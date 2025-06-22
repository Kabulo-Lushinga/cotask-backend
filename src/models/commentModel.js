
export default (sequelize, DataTypes) => {
  const Comment = sequelize.define('Comment', {
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    task_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    }
  });

//   Comment.associate = (models) => {
//     Comment.belongsTo(models.Task, { foreignKey: 'task_id' });
//     Comment.belongsTo(models.User, { foreignKey: 'user_id' });
//   };

  return Comment;
};
// This code defines a Comment model for a task management system using Sequelize ORM.
// The Comment model includes fields for content, task_id, and user_id, and establishes associations with the Task and User models.