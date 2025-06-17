import express from 'express';
import authRoutes from './routes/publicRoutes/authRoutes.js';
import db from './models/index.js';

const app = express();

app.use(express.json());
app.use('/api/auth', authRoutes);

app.get('/health', (_, res) => res.json({ status: 'ok' }));

// Sync DB before starting the server
db.sequelize.sync()
  .then(() => console.log('Database synced'))
  .catch(err => console.error('DB sync error:', err));

export default app;
