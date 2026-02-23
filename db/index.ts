import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import * as schema from './schema';
import path from 'path';

const sqlite = new Database(path.join(process.cwd(), 'sqlite.db'));
export const db = drizzle(sqlite, { schema });

// Initialize database
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS interpretes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    photo TEXT NOT NULL,
    rating REAL NOT NULL DEFAULT 0,
    reviews INTEGER NOT NULL DEFAULT 0,
    specialties TEXT NOT NULL,
    mode TEXT NOT NULL,
    distance TEXT NOT NULL,
    price TEXT NOT NULL,
    available INTEGER NOT NULL DEFAULT 1,
    verified INTEGER NOT NULL DEFAULT 0,
    bio TEXT NOT NULL,
    diploma TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_id INTEGER NOT NULL,
    interprete_id INTEGER NOT NULL,
    date TEXT NOT NULL,
    duration INTEGER NOT NULL,
    price REAL NOT NULL,
    mode TEXT NOT NULL,
    status TEXT NOT NULL,
    FOREIGN KEY (interprete_id) REFERENCES interpretes(id)
  );
`);

// Seed data if empty
const count = sqlite.prepare('SELECT COUNT(*) as count FROM interpretes').get() as { count: number };
if (count.count === 0) {
  const insertInterprete = sqlite.prepare(`
    INSERT INTO interpretes (name, photo, rating, reviews, specialties, mode, distance, price, available, verified, bio, diploma)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  insertInterprete.run(
    "Sophie Martin", "https://picsum.photos/400/400?random=1", 4.9, 124,
    JSON.stringify(["Médical", "Éducation", "Juridique"]), JSON.stringify(["Visio", "Présentiel"]),
    "2.5 km", "45€/h", 1, 1,
    "Interprète diplômée depuis 8 ans, spécialisée dans les rendez-vous médicaux et le suivi éducatif. J'assure une traduction fluide et précise, avec une grande expressivité.",
    "Master Interprétation LSF/Français"
  );
  
  insertInterprete.run(
    "Thomas Dubois", "https://picsum.photos/400/400?random=2", 4.7, 89,
    JSON.stringify(["Juridique", "Entreprise"]), JSON.stringify(["Visio"]),
    "À distance", "50€/h", 0, 1,
    "Spécialisé dans le domaine juridique et les réunions d'entreprise. Traduction rigoureuse et professionnelle.",
    "Diplôme d'Etat d'Interprète LSF"
  );

  insertInterprete.run(
    "Marie Leroy", "https://picsum.photos/400/400?random=3", 5.0, 210,
    JSON.stringify(["Médical", "Entreprise"]), JSON.stringify(["Visio", "Présentiel"]),
    "5.1 km", "40€/h", 1, 1,
    "Expérience de 12 ans en milieu hospitalier et en entreprise. Je m'adapte à tous les contextes avec bienveillance.",
    "Licence Professionnelle Interprète LSF"
  );

  const insertSession = sqlite.prepare(`
    INSERT INTO sessions (client_id, interprete_id, date, duration, price, mode, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  insertSession.run(1, 1, "2023-10-12T14:00:00Z", 60, 45.00, "Visio", "completed");
  insertSession.run(1, 2, "2023-10-15T09:00:00Z", 120, 100.00, "Visio", "completed");
  insertSession.run(1, 3, "2023-10-20T10:30:00Z", 30, 20.00, "Présentiel", "pending");
}
