CREATE TABLE `play` (
	`game` text NOT NULL,
	`day` text NOT NULL,
	`count` integer NOT NULL,
	PRIMARY KEY(`game`, `day`)
);
