import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

export const interpretes = sqliteTable('interpretes', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  photo: text('photo').notNull(),
  rating: real('rating').notNull().default(0),
  reviews: integer('reviews').notNull().default(0),
  specialties: text('specialties', { mode: 'json' }).$type<string[]>().notNull(),
  mode: text('mode', { mode: 'json' }).$type<string[]>().notNull(),
  distance: text('distance').notNull(),
  price: text('price').notNull(),
  available: integer('available', { mode: 'boolean' }).notNull().default(true),
  verified: integer('verified', { mode: 'boolean' }).notNull().default(false),
  bio: text('bio').notNull(),
  diploma: text('diploma').notNull(),
});

export const sessions = sqliteTable('sessions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  clientId: integer('client_id').notNull(),
  interpreteId: integer('interprete_id').notNull().references(() => interpretes.id),
  date: text('date').notNull(),
  duration: integer('duration').notNull(),
  price: real('price').notNull(),
  mode: text('mode').notNull(),
  status: text('status').notNull(), // 'pending', 'completed', 'cancelled'
});
