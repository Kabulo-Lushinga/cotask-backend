//src/models/taskModel.js
export default (sequelize, DataTypes) => {
  const Task = sequelize.define(
    'Task',
    {
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM('pending', 'in_progress', 'completed'),
        defaultValue: 'pending',
        allowNull: false,
      },
      assigned_to: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      due_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      paranoid: true,      //  soft delete enabled
      timestamps: true,    //  includes createdAt and updatedAt
      tableName: 'Tasks',  // optional
    }
  );

  return Task;
};
// This code defines a Task model for a task management system using Sequelize ORM.
// The Task model includes fields for title, description, status, assigned user, and due date.
// It also enables soft delete functionality (paranoid), timestamps for createdAt and updatedAt, and specifies the table name as 'Tasks'.