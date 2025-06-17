import { Sequelize } from 'sequelize';
import config from '../config/config.js';
import userModel from './userModel.js';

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

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;
db.User = userModel(sequelize);

export default db;
