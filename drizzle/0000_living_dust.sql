CREATE TABLE `cocina_ingredient_prices` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`category` text NOT NULL,
	`unit` text NOT NULL,
	`regular_price` integer NOT NULL,
	`source_url` text NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `cocina_meal_costs` (
	`meal_id` text PRIMARY KEY NOT NULL,
	`grocery_cost` integer NOT NULL,
	`protein_cost` integer NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `cocina_settings` (
	`id` integer PRIMARY KEY NOT NULL,
	`grocery_markup` integer DEFAULT 15 NOT NULL,
	`waste_allowance` integer DEFAULT 6 NOT NULL,
	`child_ratio` integer DEFAULT 60 NOT NULL,
	`packaging_home` integer DEFAULT 12000 NOT NULL,
	`packaging_villa` integer DEFAULT 22000 NOT NULL,
	`sauce_fee` integer DEFAULT 12000 NOT NULL,
	`prep_chicken` integer DEFAULT 8000 NOT NULL,
	`prep_beef` integer DEFAULT 12000 NOT NULL,
	`prep_pork` integer DEFAULT 9000 NOT NULL,
	`prep_brunch` integer DEFAULT 8500 NOT NULL,
	`prep_vegetarian` integer DEFAULT 7000 NOT NULL,
	`source` text DEFAULT 'Éxito regular shelf-price reference · Cartagena weekly table' NOT NULL,
	`updated_at` text NOT NULL
);
