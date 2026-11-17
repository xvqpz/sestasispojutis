import { db } from "#lib/server/db.js";

export async function load() {
  await db.command({ ping: 1 });
  return { status: "Connected to MongoDB" };
}