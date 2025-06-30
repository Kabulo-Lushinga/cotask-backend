// export default (sequelize, DataTypes) => {
//   const User = sequelize.define(
//     'User',
//     {
//       email: {
//         type: DataTypes.STRING,
//         unique: true,
//         allowNull: false,
//         validate: { isEmail: true },
//       },
//       password: {
//         type: DataTypes.STRING,
//         allowNull: false,
//       },
//       role: {
//         type: DataTypes.ENUM('admin', 'employee', 'supervisor'),
//         defaultValue: 'employee',
//         allowNull: false,
//       },
// bio: {
//   type: DataTypes.TEXT,
//   allowNull: true,
// },
// phoneNumber: {
//   type: DataTypes.STRING,
//   allowNull: true,
// },
// avatarUrl: {
//   type: DataTypes.STRING,
//   allowNull: true, // Optional for user profile pictures
// },
//     },
//     {
//       paranoid: true,      // enables soft delete (adds deletedAt)
//       timestamps: true,    // ensures createdAt & updatedAt
//       tableName: 'Users',  // optional: explicitly set table name
//     }
//   );

//   // User.associate = (models) => {
//   //   User.hasMany(models.Task, { foreignKey: 'assigned_to' });
//   //   User.hasMany(models.Comment, { foreignKey: 'userId' });
//   //   User.hasMany(models.Notification, { foreignKey: 'toUserId' });
//   // };

//   return User;
// };
