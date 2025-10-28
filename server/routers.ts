import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getDb } from "./db";
import { customerSubmissions } from "../drizzle/schema";
import { eq } from "drizzle-orm";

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
        
        const results = await db.select().from(customerSubmissions).orderBy(customerSubmissions.createdAt);
        return results;
      }),
    
    delete: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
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
  }),
});

export type AppRouter = typeof appRouter;
