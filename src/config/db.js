import { Sequelize } from 'sequelize';
import config from './config.js';

const sequelize = new Sequelize(
  config.db.database,
  config.db.username,
  config.db.password,
  {
    host: config.db.host,
    dialect: config.db.dialect,
    logging: false,
  }
);

// Optional: Sync DB automatically during dev
export const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true }); // Use { force: true } only for dev resets
    console.log('✅ Database synced successfully.');
  } catch (error) {
    console.error('❌ Failed to sync database:', error.message);
  }
};

export default sequelize;
