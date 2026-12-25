CREATE TABLE `events` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`channel` text NOT NULL,
	`slot` text NOT NULL,
	`payload` text NOT NULL,
	`stamp` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `events_channel_slot_unique` ON `events` (`channel`,`slot`);