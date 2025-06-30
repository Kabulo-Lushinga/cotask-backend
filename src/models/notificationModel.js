// export default (sequelize, DataTypes) => {
//   const Notification = sequelize.define('Notification', {
//     toUserId: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//     },
//     title: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     message: {
//       type: DataTypes.TEXT,
//       allowNull: false,
//     },
//     read: {
//       type: DataTypes.BOOLEAN,
//       defaultValue: false,
//     }
//   });

//   // Notification.associate = (models) => {
//   //   Notification.belongsTo(models.User, { foreignKey: 'toUserId' });
//   // };

//   return Notification;
// };
// // This code defines a Notification model for a notification system using Sequelize ORM.
// // The Notification model includes fields for the user to whom the notification is sent (toUserId),