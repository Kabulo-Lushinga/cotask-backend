import express from 'express';
import authRoutes from './routes/publicRoutes/authRoutes.js';
import db from './models/index.js';


const app = express();

app.use(express.json());
app.use('/api/auth', authRoutes);

app.get('/health', (_, res) => res.json({ status: 'ok' }));
app.get('/', (req, res) => {
  res.send('Welcome to the CoTask API!');
});

app.get('/test-db', async (_, res) => {
  try {
    const users = await db.User.findAll();
    res.json({ success: true, users });
  } catch (error) {
    console.error('DB Test Error:', error); // log full error
    res.status(500).json({ success: false, error: error.message || 'Unknown DB error' });
  }
});

// Sync DB before starting the server
db.sequelize.sync()
  .then(() => console.log('Database synced'))
  .catch(err => console.error('DB sync error:', err));

export default app;
