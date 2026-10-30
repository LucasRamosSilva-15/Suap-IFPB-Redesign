import express, { Express } from 'express';
import cors from 'cors';
import { createApiRouter } from './routes';
import { setupAssociations } from '../infrastructure/database';

export function createApp(): Express {
  setupAssociations();

  const app = express();

  app.use(cors());
  app.use(express.json());

  // Rotas da API RESTful
  app.use('/api', createApiRouter());

  return app;
}

