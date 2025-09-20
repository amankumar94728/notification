import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { connectDb } from './db.js';
import { adminRouter } from './routes/admin.js';
import { userRouter } from './routes/user.js';
import { analyticsRouter } from './routes/analytics.js';
import { startScheduler } from './services/scheduler.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/admin', adminRouter);
app.use('/api/user', userRouter);
app.use('/api/admin/analytics', analyticsRouter);

const PORT = process.env.PORT || 4000;

async function bootstrap() {
  await connectDb(process.env.MONGODB_URI);
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server running on http://localhost:${PORT}`);
  });

  startScheduler({
    tickSeconds: parseInt(process.env.SCHEDULER_TICK_SECONDS || '60', 10)
  });
}

bootstrap().catch((e) => {
  // eslint-disable-next-line no-console
  console.error('Bootstrap error', e);
  process.exit(1);
});
