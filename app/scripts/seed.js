#!/usr/bin/env node
const { readFileSync } = require('fs');
const { resolve } = require('path');
const { Client } = require('pg');

(async () => {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error('DATABASE_URL is not set');
    process.exit(1);
  }
  const client = new Client({ connectionString: databaseUrl });
  await client.connect();
  const seedPath = resolve(__dirname, '../database/seed.sql');
  const sql = readFileSync(seedPath, 'utf8');
  try {
    await client.query('BEGIN');
    await client.query(sql);
    await client.query('COMMIT');
    console.log('Seed completed successfully');
  } catch (e) {
    await client.query('ROLLBACK');
    console.error('Seed failed:', e.message);
    process.exit(1);
  } finally {
    await client.end();
  }
})();
