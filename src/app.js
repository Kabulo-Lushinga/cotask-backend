import express from 'express';
import cors from 'cors';
import authRoutes from './routes/publicRoutes/authRoutes.js';
import adminRoutes from './routes/privateRoutes/adminRoutes.js';
import employeeRoutes from './routes/privateRoutes/employeeRoutes.js';
import supervisorRoutes from './routes/privateRoutes/supervisorRoutes.js';
import userRoutes from './routes/privateRoutes/userRoutes.js';
import taskRoutes from './routes/privateRoutes/taskRoutes.js';
import chatRoutes from './routes/privateRoutes/chatRoutes.js';
import notificationRoutes from './routes/privateRoutes/notificationRoutes.js';
import db from './models/index.js';
import { syncDatabase } from './config/db.js';

const app = express();

// ✅ 1. Apply CORS before any routes
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

// ✅ 2. Parse JSON before routes
app.use((req, res, next) => {
  if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
    express.json()(req, res, next);
  } else {
    next();
  }
});

// ✅ 3. Sync the DB before using any routes
await syncDatabase();

// ✅ 4. Register all routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/employee', employeeRoutes);
app.use('/api/supervisor', supervisorRoutes);
app.use('/api/user', userRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/notifications', notificationRoutes);

// ✅ 5. Health + test endpoints
app.get('/health', (_, res) => res.json({ status: 'ok' }));

app.get('/', (_, res) => {
  res.send('Welcome to the CoTask API!');
});

app.get('/test-db', async (_, res) => {
  try {
    const users = await db.User.findAll();
    res.json({ success: true, users });
  } catch (error) {
    console.error('DB Test Error:', error);
    res.status(500).json({ success: false, error: error.message || 'Unknown DB error' });
  }
});

// ✅ 6. Final DB sync check (optional, for logging only)
db.sequelize.sync()
  .then(() => console.log('Database synced'))
  .catch(err => console.error('DB sync error:', err));

// ✅ 7. Catch-all 404
app.use((_, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

export default app;
