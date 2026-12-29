import { sql } from "drizzle-orm";
import {
  check,
  date,
  index,
  pgEnum,
  pgTable,
  real,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

import { foods, nutrientColumns } from "./foods";
import { users } from "./users";

export const mealType = pgEnum("meal_type", [
  "breakfast",
  "lunch",
  "dinner",
  "snack",
]);

export const mealSource = pgEnum("meal_source", ["manual", "photo", "chat"]);

/**
 * A named thing the user eats, such as "Homemade pizza". Its ingredients are
 * not stored here: they come from the last few times it was eaten.
 */
export const dishes = pgTable(
  "dishes",
  {
    id: uuid().primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    name: text().notNull(),
    /** Starred dishes are the user's recipe book. */
    starredAt: timestamp("starred_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("dishes_user_id_idx").on(table.userId)],
);

/** Only meals the user has confirmed. Photo suggestions are not stored. */
export const meals = pgTable(
  "meals",
  {
    id: uuid().primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: mealType().notNull(),
    source: mealSource().notNull(),
    eatenAt: timestamp("eaten_at", { withTimezone: true }).notNull(),
    /** The user's own calendar day, fixed when logged so travel can't move it. */
    localDate: date("local_date").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("meals_user_id_local_date_idx").on(table.userId, table.localDate),
  ],
);

/** Nutrients are copied in for the portion eaten, so history never shifts. */
export const mealItems = pgTable(
  "meal_items",
  {
    id: uuid().primaryKey().defaultRandom(),
    mealId: uuid("meal_id")
      .notNull()
      .references(() => meals.id, { onDelete: "cascade" }),
    /** Null for a food logged on its own, or if the dish was deleted. */
    dishId: uuid("dish_id").references(() => dishes.id, {
      onDelete: "set null",
    }),
    /** Null when nothing in `foods` matched. */
    foodId: uuid("food_id").references(() => foods.id, {
      onDelete: "set null",
    }),
    name: text().notNull(),
    grams: real().notNull(),
    ...nutrientColumns(),
  },
  (table) => [
    index("meal_items_meal_id_idx").on(table.mealId),
    index("meal_items_dish_id_idx").on(table.dishId),
    index("meal_items_food_id_idx").on(table.foodId),
    check("meal_items_grams_positive", sql`${table.grams} > 0`),
  ],
);
