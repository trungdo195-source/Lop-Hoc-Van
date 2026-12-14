import { createHttpServer } from './http.js';
import { pool, runMigrations } from './db.js';
import { finalizeDueSessions } from './attendance/service.js';
import { seedDemoData } from './seed.js';

async function start(): Promise<void> {
  await runMigrations();
  if (process.env.SEED_DEMO_DATA !== 'false') await seedDemoData();
  await finalizeDueSessions();

  const server = createHttpServer();
  const port = Number(process.env.PORT ?? 3000);
  const host = process.env.HOST ?? '0.0.0.0';
  server.listen(port, host, () => console.log(`Local app listening on ${host}:${port}`));
  const scheduler = setInterval(() => {
    void finalizeDueSessions().catch(() => console.error('Session finalization failed; detail omitted from logs'));
  }, 1000);
  scheduler.unref();
  const stop = () => server.close(() => { void pool.end().finally(() => process.exit(0)); });
  process.on('SIGTERM', stop);
  process.on('SIGINT', stop);
}

void start().catch((error: unknown) => {
  const failure = error instanceof Error ? error : new Error(String(error));
  const code = 'code' in failure ? String(failure.code) : 'UNKNOWN';
  console.error(`Application startup failed (${code}): ${failure.message}`);
  void pool.end().finally(() => process.exit(1));
});
