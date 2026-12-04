import "server-only";

import { Pool } from "pg";

export type LeadIntent = "interest" | "guide";
export type LeadAudience = "organizer" | "arena";

export type NewLead = {
  name: string;
  email: string;
  phone: string;
  company: string | null;
  audience: LeadAudience;
  selectedPlan: string | null;
  intent: LeadIntent;
};

const globalForPostgres = globalThis as typeof globalThis & {
  leadPool?: Pool;
  leadTableReady?: Promise<void>;
};

function getPool() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured");
  }

  globalForPostgres.leadPool ??= new Pool({
    connectionString,
    max: 5,
    connectionTimeoutMillis: 8_000,
  });
  return globalForPostgres.leadPool;
}

async function ensureLeadTable() {
  globalForPostgres.leadTableReady ??= (async () => {
    const pool = getPool();
    await pool.query(`
      CREATE TABLE IF NOT EXISTS marketing_leads (
        id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        company TEXT,
        audience TEXT NOT NULL CHECK (audience IN ('organizer', 'arena')),
        selected_plan TEXT,
        intent TEXT NOT NULL CHECK (intent IN ('interest', 'guide')),
        consented_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await pool.query(`ALTER TABLE marketing_leads ADD COLUMN IF NOT EXISTS audience TEXT`);
    await pool.query(`ALTER TABLE marketing_leads ADD COLUMN IF NOT EXISTS selected_plan TEXT`);
  })();

  await globalForPostgres.leadTableReady;
}

export async function saveLead(lead: NewLead) {
  await ensureLeadTable();

  await getPool().query(
    `
      INSERT INTO marketing_leads (name, email, phone, company, audience, selected_plan, intent)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
    `,
    [lead.name, lead.email, lead.phone, lead.company, lead.audience, lead.selectedPlan, lead.intent],
  );
}
