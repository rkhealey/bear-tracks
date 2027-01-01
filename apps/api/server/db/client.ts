import "server-only";

import { attachDatabasePool } from "@vercel/functions";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import { DB_MISSING_URL_MESSAGE } from "@/constants/db";
import { reportError } from "@/server/report-error";

import * as schema from "./schema";

// Without this, `pg` would quietly try a database on localhost.
if (!process.env.DATABASE_URL) throw new Error(DB_MISSING_URL_MESSAGE);

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// An idle connection that drops would otherwise crash the process.
pool.on("error", (error) => reportError("database_pool", error));

// Closes idle connections before Vercel suspends the function.
attachDatabasePool(pool);

export const db = drizzle({ client: pool, schema });
