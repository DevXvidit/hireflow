import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env';
import { errorHandler, notFoundHandler } from './middleware/error-handler';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN === '*' ? true : env.CORS_ORIGIN.split(',') }));
  app.use(express.json({ limit: '1mb' }));
  if (env.NODE_ENV !== 'test') app.use(morgan('dev'));

  app.get('/api/v1/health', (_req, res) => {
    res.json({ data: { status: 'ok', time: new Date().toISOString() } });
  });

  // Module routers are mounted here as they are built:
  // app.use('/api/v1/auth', authRouter);
  // app.use('/api/v1/jobs', jobsRouter);
  // app.use('/api/v1/users', usersRouter);
  // app.use('/api/v1/bookmarks', bookmarksRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
