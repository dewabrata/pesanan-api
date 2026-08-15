import express from 'express';
import cors from 'cors';
import { router } from './routes.js';

export function buatApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use('/api', router);
  return app;
}
