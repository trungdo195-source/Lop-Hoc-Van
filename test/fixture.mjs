import pg from 'pg';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';

export async function startFixture() {
  const url = 'postgres://fixture:synthetic_only@127.0.0.1:55433/lop_hoc_test';
  const admin = new pg.Client(url);
  await admin.connect();
  const schema = 'suite_' + randomUUID().replaceAll('-', '');
  await admin.query('CREATE SCHEMA ' + schema);
  process.env.DATABASE_URL = url + '?options=-csearch_path%3D' + schema;
  for (const user of ['owner','spouse','mother','support']) {
    process.env['DEMO_' + user.toUpperCase() + '_PASSWORD'] = user + '-demo-password-only';
  }
  const {pool, runMigrations} = await import('../dist/server/db.js');
  const {seedDemoData} = await import('../dist/server/seed.js');
  const {createHttpServer} = await import('../dist/server/http.js');
  const server = createHttpServer();
  if ((await pool.query('select current_schema() as name')).rows[0].name !== schema) throw new Error('Unsafe test schema');
  await runMigrations();
  await seedDemoData();
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  return {pool,server,seedDemoData,baseUrl:'http://127.0.0.1:'+server.address().port,
    async close() {
      server.close();
      server.closeAllConnections();
      await pool.end();
      await admin.query('DROP SCHEMA ' + schema + ' CASCADE');
      await admin.end();
    }};
}
