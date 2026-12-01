CREATE TABLE `settings` (`id` integer PRIMARY KEY NOT NULL, `data` text NOT NULL);
--> statement-breakpoint
CREATE TABLE `inquiries` (`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL, `name` text NOT NULL, `phone` text NOT NULL, `service` text NOT NULL, `message` text NOT NULL, `created` text NOT NULL);
