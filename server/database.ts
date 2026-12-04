import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

export function openDatabase(path = process.env.DATABASE_PATH ?? "./data/requests.sqlite") {
  const databasePath = path === ":memory:" ? path : resolve(path);
  if (databasePath !== ":memory:") {
    mkdirSync(dirname(databasePath), { recursive: true });
  }
  const db = new Database(databasePath);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.exec(`
    CREATE TABLE IF NOT EXISTS service_requests (
      request_id TEXT PRIMARY KEY,
      created_at TEXT NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      vehicle_year TEXT NOT NULL,
      vehicle TEXT NOT NULL,
      license_plate TEXT NOT NULL,
      mileage TEXT NOT NULL,
      service_date TEXT NOT NULL,
      preferred_time TEXT NOT NULL,
      selected_services TEXT NOT NULL,
      notes TEXT NOT NULL,
      replaced_parts TEXT NOT NULL,
      written_estimate TEXT NOT NULL,
      additional_repairs TEXT NOT NULL,
      sms_consent INTEGER NOT NULL CHECK (sms_consent IN (0, 1))
    )
  `);
  return db;
}
