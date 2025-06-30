import Sequelize from 'sequelize';
import sequelize from '../config/db.js';
// // Importing models
// import UserModel from './userModel.js';
// import TaskModel from './taskModel.js';
// import CommentModel from './commentModel.js';
// import NotificationModel from './notificationModel.js';

// // Initialize models
// const User = UserModel(sequelize, Sequelize.DataTypes);
// const Task = TaskModel(sequelize, Sequelize.DataTypes);
// const Comment = CommentModel(sequelize, Sequelize.DataTypes);
// const Notification = NotificationModel(sequelize, Sequelize.DataTypes);

// // Associations
// // User.hasMany(Task, { foreignKey: 'assigned_to' });
// // Task.belongsTo(User, { foreignKey: 'assigned_to' });

// // User.hasMany(Comment, { foreignKey: 'user_id' });
// // Comment.belongsTo(User, { foreignKey: 'user_id' });

// // Task.hasMany(Comment, { foreignKey: 'task_id' });
// // Comment.belongsTo(Task, { foreignKey: 'task_id' });

// // User.hasMany(Notification, { foreignKey: 'toUserId' });
// // Notification.belongsTo(User, { foreignKey: 'toUserId' });

// Export everything
// const db = {
//   sequelize,
//   Sequelize,
//   User,
//   Task,
//   Comment,
//   Notification,
// };
const db = {
  sequelize,
  Sequelize,
};
export default db;