import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const cocinaSettings = sqliteTable("cocina_settings", {
  id: integer("id").primaryKey(),
  groceryMarkup: integer("grocery_markup").notNull().default(15),
  wasteAllowance: integer("waste_allowance").notNull().default(6),
  childRatio: integer("child_ratio").notNull().default(60),
  packagingHome: integer("packaging_home").notNull().default(12000),
  packagingVilla: integer("packaging_villa").notNull().default(22000),
  sauceFee: integer("sauce_fee").notNull().default(12000),
  prepChicken: integer("prep_chicken").notNull().default(8000),
  prepBeef: integer("prep_beef").notNull().default(12000),
  prepPork: integer("prep_pork").notNull().default(9000),
  prepBrunch: integer("prep_brunch").notNull().default(8500),
  prepVegetarian: integer("prep_vegetarian").notNull().default(7000),
  source: text("source").notNull().default("Éxito regular shelf-price reference · Cartagena weekly table"),
  updatedAt: text("updated_at").notNull(),
});

export const cocinaMealCosts = sqliteTable("cocina_meal_costs", {
  mealId: text("meal_id").primaryKey(),
  groceryCost: integer("grocery_cost").notNull(),
  proteinCost: integer("protein_cost").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const cocinaIngredientPrices = sqliteTable("cocina_ingredient_prices", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  unit: text("unit").notNull(),
  regularPrice: integer("regular_price").notNull(),
  sourceUrl: text("source_url").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const cocinaOperations = sqliteTable("cocina_operations", {
  id: integer("id").primaryKey(),
  dailyCapacity: integer("daily_capacity").notNull().default(12),
  cutoffHomeHours: integer("cutoff_home_hours").notNull().default(24),
  cutoffVillaHours: integer("cutoff_villa_hours").notNull().default(48),
  volumeDiscount3: integer("volume_discount_3").notNull().default(0),
  volumeDiscount5: integer("volume_discount_5").notNull().default(0),
  deliveryZones: text("delivery_zones").notNull().default("Cartagena urbana"),
  blackoutDates: text("blackout_dates").notNull().default(""),
  substitutionPolicy: text("substitution_policy").notNull().default("Confirmar sustituciones materiales antes del pago"),
  coldChecklist: text("cold_checklist").notNull().default("Proteína sellada; salsas separadas; etiqueta de refrigeración; temperatura de despacho registrada"),
  recurringEnabled: integer("recurring_enabled", { mode: "boolean" }).notNull().default(false),
  updatedAt: text("updated_at").notNull(),
});

export const cocinaMealAdmin = sqliteTable("cocina_meal_admin", {
  mealId: text("meal_id").primaryKey(),
  available: integer("available", { mode: "boolean" }).notNull().default(true),
  videoUrl: text("video_url").notNull().default("/assets/kitchen-cut.mp4"),
  blackoutDates: text("blackout_dates").notNull().default(""),
  substitutionNotes: text("substitution_notes").notNull().default(""),
  relatedProducts: text("related_products").notNull().default("deditos,sauces"),
  updatedAt: text("updated_at").notNull(),
});

export const cocinaPriceHistory = sqliteTable("cocina_price_history", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  ingredientId: text("ingredient_id").notNull(),
  regularPrice: integer("regular_price").notNull(),
  groceryMarkup: integer("grocery_markup").notNull(),
  recordedAt: text("recorded_at").notNull(),
});
