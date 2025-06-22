export default (sequelize, DataTypes) => {
  const Task = sequelize.define('Task', {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: DataTypes.TEXT,
    status: {
      type: DataTypes.ENUM('pending', 'in-progress', 'completed'),
      defaultValue: 'pending',
    },
    due_date: DataTypes.DATE,
    assigned_to: {
      type: DataTypes.INTEGER,
      allowNull: false,
    }
  });

//   Task.associate = (models) => {
//     Task.belongsTo(models.User, { foreignKey: 'assigned_to' });
//     Task.hasMany(models.Comment, { foreignKey: 'task_id' });
//   };

  return Task;
};
// This code defines a Task model for a task management system using Sequelize ORM.
// The Task model includes fields for title, description, status, due date, and the user to whom the task is assigned.