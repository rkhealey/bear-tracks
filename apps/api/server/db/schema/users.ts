import { sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

/** Anonymous by default. Deleting a row deletes everything the user logged. */
export const users = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const sessions = pgTable(
  "sessions",
  {
    id: uuid().primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    /** Hash only, so a leaked database can't be used to sign in. */
    tokenHash: text("token_hash").notNull().unique(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("sessions_user_id_idx").on(table.userId)],
);

export const profiles = pgTable(
  "profiles",
  {
    userId: uuid("user_id")
      .primaryKey()
      .references(() => users.id, { onDelete: "cascade" }),
    displayName: text("display_name"),
    /** IANA name, such as "Europe/London". Decides which day a meal is on. */
    timezone: text().notNull(),
    /** ISO country code. Decides what is in season. */
    region: text(),
    /** Null means the user hasn't chosen a target. */
    proteinTargetGrams: integer("protein_target_grams"),
    weeklyPlantTarget: integer("weekly_plant_target").notNull().default(30),
    /** Null until onboarding is finished or skipped. */
    onboardedAt: timestamp("onboarded_at", { withTimezone: true }),
    /** Tells "no allergies" apart from "never answered". */
    allergiesConfirmedAt: timestamp("allergies_confirmed_at", {
      withTimezone: true,
    }),
  },
  (table) => [
    check("profiles_protein_target_positive", sql`${table.proteinTargetGrams} > 0`),
    check("profiles_plant_target_positive", sql`${table.weeklyPlantTarget} > 0`),
  ],
);
