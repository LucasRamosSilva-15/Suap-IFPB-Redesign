import { initDatabase, sequelize } from '../src/backend/infrastructure/database';

beforeAll(async () => {
  (process.env as Record<string, string | undefined>).NODE_ENV = 'test';
  await initDatabase(true);
});

afterAll(async () => {
  await sequelize.close();
});
