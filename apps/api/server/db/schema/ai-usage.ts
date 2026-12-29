import {
  bigint,
  index,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

import { users } from "./users";

export const aiFeature = pgEnum("ai_feature", ["chat", "photo"]);

/** One row per model call. Backs per-user limits and the daily spending cap. */
export const aiUsage = pgTable(
  "ai_usage",
  {
    id: uuid().primaryKey().defaultRandom(),
    /** Kept without the user on deletion, so deleting can't reset the cap. */
    userId: uuid("user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    feature: aiFeature().notNull(),
    model: text().notNull(),
    /** Millionths of a US dollar. */
    costMicros: bigint("cost_micros", { mode: "number" }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("ai_usage_user_id_created_at_idx").on(table.userId, table.createdAt),
    index("ai_usage_created_at_idx").on(table.createdAt),
  ],
);
