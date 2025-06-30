// export default (sequelize, DataTypes) => {
//   const Comment = sequelize.define(
//     'Comment',
//     {
//       content: {
//         type: DataTypes.TEXT,
//         allowNull: false,
//       },
//       task_id: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//         references: {
//           model: 'Tasks',
//           key: 'id',
//         },
//         onDelete: 'CASCADE',
//       },
//       user_id: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//         references: {
//           model: 'Users',
//           key: 'id',
//         },
//         onDelete: 'CASCADE',
//       },
//     },
//     {
//       paranoid: true,
//       timestamps: true,
//       tableName: 'Comments',
//     }
//   );

//  return Comment;
// };
// // This model defines a Comment with fields for content, task_id, and user_id.
// // It includes soft delete functionality (paranoid), timestamps for createdAt and updatedAt, and specifies the table name as 'Comments'.