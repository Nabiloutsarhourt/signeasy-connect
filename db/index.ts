import { drizzle } from 'drizzle-orm/d1';
import * as schema from './schema';

// Get D1 database from Cloudflare context
// For local development, you'll need a D1 binding in wrangler.toml
export function getDb(database: D1Database) {
  return drizzle(database, { schema });
}

// Export a default instance for compatibility
// This will be used in development
export let db: any = null;

// Initialize db if available in environment
if (typeof globalThis !== 'undefined' && (globalThis as any).DB) {
  db = drizzle((globalThis as any).DB, { schema });
}

// Note: Use Drizzle migrations for D1
// Run: drizzle-kit generate --out ./drizzle --schema ./db/schema.ts
// Then deploy with: wrangler d1 migrations apply signeasy-db
//
// For seed data, use: wrangler d1 execute signeasy-db --file ./db/seed.sql

