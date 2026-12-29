import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  index,
  pgEnum,
  pgTable,
  primaryKey,
  real,
  smallint,
  text,
  unique,
  uuid,
} from "drizzle-orm/pg-core";

import { users } from "./users";

export const foodSource = pgEnum("food_source", ["usda", "custom"]);

export const allergen = pgEnum("allergen", [
  "celery",
  "crustaceans",
  "egg",
  "fish",
  "gluten",
  "lupin",
  "milk",
  "molluscs",
  "mustard",
  "peanut",
  "sesame",
  "soy",
  "sulphites",
  "tree_nuts",
]);

/** Shared by `foods` (per 100g) and `meal_items` (for the portion eaten). */
export const nutrientColumns = () => ({
  energyKcal: real("energy_kcal"),
  proteinGrams: real("protein_grams"),
  carbohydrateGrams: real("carbohydrate_grams"),
  sugarGrams: real("sugar_grams"),
  fibreGrams: real("fibre_grams"),
  fatGrams: real("fat_grams"),
  saturatedFatGrams: real("saturated_fat_grams"),
  sodiumMilligrams: real("sodium_milligrams"),
  alcoholGrams: real("alcohol_grams"),
});

/** Nutrients are per 100g. Null means unknown, which is not the same as zero. */
export const foods = pgTable(
  "foods",
  {
    id: uuid().primaryKey().defaultRandom(),
    source: foodSource().notNull(),
    /** The food's ID in the source dataset. */
    sourceId: text("source_id"),
    /** Set only on custom foods, which are private to this user. */
    ownerId: uuid("owner_id").references(() => users.id, {
      onDelete: "cascade",
    }),
    name: text().notNull(),
    /** Null means not reviewed. Never treat that as allergen-free. */
    allergens: allergen().array(),
    ...nutrientColumns(),
  },
  (table) => [
    unique("foods_source_source_id_unique").on(table.source, table.sourceId),
    index("foods_owner_id_idx").on(table.ownerId),
    check(
      "foods_custom_has_owner",
      sql`(${table.source} = 'custom') = (${table.ownerId} is not null)`,
    ),
  ],
);

/**
 * What people mean by a food: "anchovies", however many ways `foods` lists
 * them. Plant counts, seasons, opinions and allergies all attach here. Red and
 * white onion share one row, so they count as one plant.
 */
export const ingredients = pgTable("ingredients", {
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull().unique(),
  isPlant: boolean("is_plant").notNull(),
});

/** A food can have several: hummus is chickpea, sesame and garlic. */
export const foodIngredients = pgTable(
  "food_ingredients",
  {
    foodId: uuid("food_id")
      .notNull()
      .references(() => foods.id, { onDelete: "cascade" }),
    ingredientId: uuid("ingredient_id")
      .notNull()
      .references(() => ingredients.id),
  },
  (table) => [
    primaryKey({ columns: [table.foodId, table.ingredientId] }),
    index("food_ingredients_ingredient_id_idx").on(table.ingredientId),
  ],
);

export const ingredientSeasons = pgTable(
  "ingredient_seasons",
  {
    ingredientId: uuid("ingredient_id")
      .notNull()
      .references(() => ingredients.id, { onDelete: "cascade" }),
    region: text().notNull(),
    month: smallint().notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.region, table.month, table.ingredientId] }),
    check(
      "ingredient_seasons_month_valid",
      sql`${table.month} between 1 and 12`,
    ),
  ],
);
