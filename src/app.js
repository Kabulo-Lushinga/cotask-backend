import express from 'express';
import cors from 'cors';
import authRoutes from './routes/publicRoutes/authRoutes.js';
import adminRoutes from './routes/privateRoutes/adminRoutes.js';
import employeeRoutes from './routes/privateRoutes/employeeRoutes.js';
import supervisorRoutes from './routes/privateRoutes/supervisorRoutes.js';
import db from './models/index.js';
import { syncDatabase } from './config/db.js';
// import { auditLogger } from './middlewares/auditLogger.js';

// src/app.js 
// Initialize the database connection
const app = express();

app.use(express.json());

app.use('/api/auth', authRoutes);

// Role-protected private routes
app.use('/api/admin', adminRoutes);
app.use('/api/employee', employeeRoutes);
app.use('/api/supervisor', supervisorRoutes);

// Sync the DB before any routes are used
await syncDatabase(); //this ensures tables are updated before usage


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

// Sync DB before starting the server
db.sequelize.sync()
  .then(() => console.log('Database synced'))
  .catch(err => console.error('DB sync error:', err));

// Custom 404 handler
app.use((_, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

export default app;
