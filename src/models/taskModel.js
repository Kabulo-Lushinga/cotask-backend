// export default (sequelize, DataTypes) => {
//   const Task = sequelize.define(
//     'Task',
//     {
//       title: {
//         type: DataTypes.STRING,
//         allowNull: false,
//       },
//       description: {
//         type: DataTypes.TEXT,
//         allowNull: true,
//       },
//       status: {
//         type: DataTypes.ENUM('pending', 'in_progress', 'completed'),
//         defaultValue: 'pending',
//         allowNull: false,
//       },
//       assigned_to: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//       },
//       due_date: {
//         type: DataTypes.DATE,
//         allowNull: true,
//       },
//     },
//     {
//       paranoid: true,      //  soft delete enabled
//       timestamps: true,    //  includes createdAt and updatedAt
//       tableName: 'Tasks',  // optional
//     }
//   );

//   // Task.associate = (models) => {
//   //   Task.belongsTo(models.User, { foreignKey: 'assigned_to' });
//   //   if (models.Comment) {
//   //     Task.hasMany(models.Comment, { foreignKey: 'taskId', as: 'comments' });
//   //   }
//   // };

//   return Task;
// };
