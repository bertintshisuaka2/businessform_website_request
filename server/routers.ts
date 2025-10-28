import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getDb } from "./db";
import { customerSubmissions, statistics } from "../drizzle/schema";
import { eq, sql } from "drizzle-orm";

const ADMIN_PIN = "3495";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  customer: router({
    submit: publicProcedure
      .input(z.object({
        businessName: z.string().min(1),
        contactName: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
        website: z.string().optional(),
        description: z.string().min(1),
        requirements: z.string().min(1),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        await db.insert(customerSubmissions).values(input);
        return { success: true };
      }),
    
    list: publicProcedure
      .query(async () => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        // Only return non-deleted items
        const results = await db.select()
          .from(customerSubmissions)
          .where(eq(customerSubmissions.deleted, 0))
          .orderBy(customerSubmissions.createdAt);
        return results;
      }),
    
    listTrash: publicProcedure
      .query(async () => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        // Only return deleted items
        const results = await db.select()
          .from(customerSubmissions)
          .where(eq(customerSubmissions.deleted, 1))
          .orderBy(customerSubmissions.deletedAt);
        return results;
      }),
    
    delete: publicProcedure
      .input(z.object({ 
        id: z.number(),
        pin: z.string()
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        // Verify PIN
        if (input.pin !== ADMIN_PIN) {
          throw new Error("Invalid PIN");
        }
        
        // Soft delete: move to trash
        await db.update(customerSubmissions)
          .set({ 
            deleted: 1,
            deletedAt: new Date()
          })
          .where(eq(customerSubmissions.id, input.id));
        
        // Update deleted count in statistics
        const stats = await db.select().from(statistics).limit(1);
        if (stats.length === 0) {
          await db.insert(statistics).values({ deletedCount: 1 });
        } else {
          await db.update(statistics)
            .set({ deletedCount: sql`${statistics.deletedCount} + 1` })
            .where(eq(statistics.id, stats[0].id));
        }
        
        return { success: true };
      }),
    
    restore: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        // Restore from trash
        await db.update(customerSubmissions)
          .set({ 
            deleted: 0,
            deletedAt: null
          })
          .where(eq(customerSubmissions.id, input.id));
        
        // Decrease deleted count in statistics
        const stats = await db.select().from(statistics).limit(1);
        if (stats.length > 0 && stats[0].deletedCount > 0) {
          await db.update(statistics)
            .set({ deletedCount: sql`${statistics.deletedCount} - 1` })
            .where(eq(statistics.id, stats[0].id));
        }
        
        return { success: true };
      }),
    
    permanentDelete: publicProcedure
      .input(z.object({ 
        id: z.number(),
        pin: z.string()
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        // Verify PIN
        if (input.pin !== ADMIN_PIN) {
          throw new Error("Invalid PIN");
        }
        
        // Permanently delete from database
        await db.delete(customerSubmissions).where(eq(customerSubmissions.id, input.id));
        
        return { success: true };
      }),
    
    updateStatus: publicProcedure
      .input(z.object({ 
        id: z.number(),
        status: z.enum(["pending", "in_progress", "completed"])
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        await db.update(customerSubmissions)
          .set({ status: input.status })
          .where(eq(customerSubmissions.id, input.id));
        return { success: true };
      }),
    
    getStats: publicProcedure
      .query(async () => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        // Get total submissions count (excluding deleted)
        const submissionsCount = await db.select({ count: sql<number>`count(*)` })
          .from(customerSubmissions)
          .where(eq(customerSubmissions.deleted, 0));
        
        // Get deleted count from statistics
        const stats = await db.select().from(statistics).limit(1);
        const deletedCount = stats.length > 0 ? stats[0].deletedCount : 0;
        
        return {
          totalSubmissions: Number(submissionsCount[0]?.count || 0),
          deletedCount,
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
