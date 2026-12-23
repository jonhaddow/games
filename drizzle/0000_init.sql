CREATE TABLE `games_best` (
	`game` text NOT NULL,
	`profile_id` text NOT NULL,
	`value` integer NOT NULL,
	`at` text NOT NULL,
	PRIMARY KEY(`game`, `profile_id`),
	FOREIGN KEY (`profile_id`) REFERENCES `games_profile`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `games_best_game_idx` ON `games_best` (`game`,`value`);--> statement-breakpoint
CREATE TABLE `games_play` (
	`game` text NOT NULL,
	`day` text NOT NULL,
	`count` integer NOT NULL,
	PRIMARY KEY(`game`, `day`)
);
--> statement-breakpoint
CREATE TABLE `games_profile` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`colour` text NOT NULL,
	`created_at` text NOT NULL
);
