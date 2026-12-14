import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { types, Pool, type PoolClient, type QueryResultRow } from 'pg';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is required');
}

// A DATE is a local calendar day, never an instant to convert to UTC.
types.setTypeParser(1082, value => value);

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  application_name: 'lop-hoc-van-local',
  connectionTimeoutMillis: 5000,
});

pool.on('error', () => {
  console.error('Unexpected PostgreSQL pool error');
});

export async function query<Row extends QueryResultRow = QueryResultRow>(
  text: string,
  values: readonly unknown[] = [],
) {
  return pool.query<Row>(text, [...values]);
}

export async function inTransaction<T>(work: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await work(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw error;
  } finally {
    client.release();
  }
}

export async function runMigrations(): Promise<void> {
  await pool.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
    name text PRIMARY KEY,
    applied_at timestamptz NOT NULL DEFAULT now()
  )`);

  const migrationName = '001_core.sql';
  const alreadyApplied = await pool.query('SELECT 1 FROM schema_migrations WHERE name = $1', [migrationName]);
  if (alreadyApplied.rowCount) return;

  const migration = await readFile(resolve(process.cwd(), 'db/migrations', migrationName), 'utf8');
  await inTransaction(async (client) => {
    for (const statement of migration.split(';').map((part) => part.trim()).filter(Boolean)) {
      await client.query(statement);
    }
    await client.query('INSERT INTO schema_migrations (name) VALUES ($1) ON CONFLICT DO NOTHING', [migrationName]);
  });
}
