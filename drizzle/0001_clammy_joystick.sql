CREATE TABLE `cocina_meal_admin` (
	`meal_id` text PRIMARY KEY NOT NULL,
	`available` integer DEFAULT true NOT NULL,
	`video_url` text DEFAULT '/assets/kitchen-cut.mp4' NOT NULL,
	`blackout_dates` text DEFAULT '' NOT NULL,
	`substitution_notes` text DEFAULT '' NOT NULL,
	`related_products` text DEFAULT 'deditos,sauces' NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `cocina_operations` (
	`id` integer PRIMARY KEY NOT NULL,
	`daily_capacity` integer DEFAULT 12 NOT NULL,
	`cutoff_home_hours` integer DEFAULT 24 NOT NULL,
	`cutoff_villa_hours` integer DEFAULT 48 NOT NULL,
	`volume_discount_3` integer DEFAULT 0 NOT NULL,
	`volume_discount_5` integer DEFAULT 0 NOT NULL,
	`delivery_zones` text DEFAULT 'Cartagena urbana' NOT NULL,
	`blackout_dates` text DEFAULT '' NOT NULL,
	`substitution_policy` text DEFAULT 'Confirmar sustituciones materiales antes del pago' NOT NULL,
	`cold_checklist` text DEFAULT 'Proteína sellada; salsas separadas; etiqueta de refrigeración; temperatura de despacho registrada' NOT NULL,
	`recurring_enabled` integer DEFAULT false NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `cocina_price_history` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`ingredient_id` text NOT NULL,
	`regular_price` integer NOT NULL,
	`grocery_markup` integer NOT NULL,
	`recorded_at` text NOT NULL
);
