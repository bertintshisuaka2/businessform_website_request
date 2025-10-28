ALTER TABLE `customer_submissions` ADD `deleted` int DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `customer_submissions` ADD `deletedAt` timestamp;