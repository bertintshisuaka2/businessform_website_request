CREATE TABLE `customer_submissions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`businessName` text NOT NULL,
	`contactName` text NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(50),
	`website` text,
	`description` text,
	`requirements` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `customer_submissions_id` PRIMARY KEY(`id`)
);
