import 'dotenv/config';
import { neon } from '@neondatabase/serverless';

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error('DATABASE_URL no está definida en .env');
  process.exit(1);
}

const sql = neon(DATABASE_URL);

async function migrate() {
  console.log('Creando tabla de guías...\n');

  await sql`
    CREATE TABLE IF NOT EXISTS guides (
      id SERIAL PRIMARY KEY,
      slug VARCHAR(160) UNIQUE NOT NULL,
      title VARCHAR(255) NOT NULL,
      excerpt TEXT NOT NULL DEFAULT '',
      body TEXT NOT NULL DEFAULT '',
      category VARCHAR(80),
      published BOOLEAN NOT NULL DEFAULT FALSE,
      published_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
    )
  `;
  console.log('✅ guides');

  // El landing y el índice sólo listan publicadas, ordenadas por fecha.
  await sql`
    CREATE INDEX IF NOT EXISTS guides_published_idx
    ON guides (published, published_at DESC)
  `;
  console.log('✅ guides_published_idx');

  console.log('\nListo.');
}

migrate().catch((err) => {
  console.error(err);
  process.exit(1);
});
