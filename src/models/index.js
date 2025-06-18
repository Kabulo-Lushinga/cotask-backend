import Sequelize from 'sequelize';
import sequelize from '../config/db.js';
import UserModel from './userModel.js';

const User = UserModel(sequelize, Sequelize.DataTypes);

const db = {
  sequelize,
  Sequelize,
  User,
};

export default db;
