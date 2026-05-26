import Database from 'better-sqlite3'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const db = new Database(join(__dirname, 'leads.db'))

db.pragma('journal_mode = WAL')

db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    make        TEXT NOT NULL,
    model       TEXT NOT NULL,
    year        TEXT NOT NULL,
    condition   TEXT NOT NULL,
    odometer    TEXT NOT NULL,
    name        TEXT NOT NULL,
    phone       TEXT NOT NULL,
    email       TEXT NOT NULL,
    postcode    TEXT NOT NULL,
    created_at  TEXT NOT NULL DEFAULT (datetime('now'))
  )
`)

const insertLead = db.prepare(`
  INSERT INTO leads (make, model, year, condition, odometer, name, phone, email, postcode)
  VALUES (@make, @model, @year, @condition, @odometer, @name, @phone, @email, @postcode)
`)

export function saveLead(data) {
  const result = insertLead.run(data)
  return result.lastInsertRowid
}

export function getLeads() {
  return db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all()
}
