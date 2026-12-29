import { sql } from "drizzle-orm";
import {
  check,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";

import { allergen, ingredients } from "./foods";
import { users } from "./users";

export const preferenceKind = pgEnum("preference_kind", ["diet", "goal"]);

/** Diets such as "mediterranean", and goals such as "cut out sugar". */
export const preferences = pgTable(
  "preferences",
  {
    id: uuid().primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    kind: preferenceKind().notNull(),
    value: text().notNull(),
  },
  (table) => [
    unique("preferences_unique").on(table.userId, table.kind, table.value),
  ],
);

/**
 * Hard rules, enforced in code and never left to the model. Each row is one of:
 * a common allergen, a specific ingredient, or the user's own words when we
 * have no match. We can't check the last kind reliably, so never call a food
 * safe for someone who has one.
 */
export const allergies = pgTable(
  "allergies",
  {
    id: uuid().primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    allergen: allergen(),
    /** No cascade: removing an ingredient must not silently drop an allergy. */
    ingredientId: uuid("ingredient_id").references(() => ingredients.id),
    other: text(),
  },
  (table) => [
    unique("allergies_unique")
      .on(table.userId, table.allergen, table.ingredientId, table.other)
      .nullsNotDistinct(),
    check(
      "allergies_one_target",
      sql`num_nonnulls(${table.allergen}, ${table.ingredientId}, ${table.other}) = 1`,
    ),
  ],
);

export const opinion = pgEnum("opinion", ["liked", "disliked"]);

/** Set from onboarding, the preferences screen, or an answer to Fido. */
export const foodOpinions = pgTable(
  "food_opinions",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    ingredientId: uuid("ingredient_id")
      .notNull()
      .references(() => ingredients.id, { onDelete: "cascade" }),
    /** Null when Fido asked and got no clear answer. */
    opinion: opinion(),
    /** Set when Fido asks, so it never asks about the same food twice. */
    askedAt: timestamp("asked_at", { withTimezone: true }),
  },
  (table) => [
    primaryKey({ columns: [table.userId, table.ingredientId] }),
    check(
      "food_opinions_not_empty",
      sql`num_nonnulls(${table.opinion}, ${table.askedAt}) > 0`,
    ),
  ],
);
