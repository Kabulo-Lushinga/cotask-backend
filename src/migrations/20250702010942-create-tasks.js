'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('Tasks', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: Sequelize.INTEGER,
    },
    title: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    description: {
      type: Sequelize.TEXT,
      allowNull: true,
    },
    status: {
      type: Sequelize.ENUM('pending', 'in_progress', 'completed'),
      allowNull: false,
      defaultValue: 'pending',
    },
    assigned_to: {
      type: Sequelize.INTEGER,
      allowNull: false,
    },
    due_date: {
      type: Sequelize.DATE,
      allowNull: true,
    },
    createdAt: {
      allowNull: false,
      type: Sequelize.DATE,
    },
    updatedAt: {
      allowNull: false,
      type: Sequelize.DATE,
    },
    deletedAt: {
      allowNull: true,
      type: Sequelize.DATE,
    },
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable('Tasks');
}
// This migration script creates a 'Tasks' table with fields for task ID, title, description, status, assigned user ID, due date, and timestamps for creation, update, and deletion.
// The 'status' field uses an ENUM type to restrict values to 'pending', 'in_progress', and 'completed'.
// The 'assigned_to' field is an integer that references the user ID of the user to whom the task is assigned.
// The 'deletedAt' field is used for soft deletes, allowing tasks to be marked as deleted without actually removing them from the database.
// The 'up' function creates the table, while the 'down' function drops it, allowing for easy rollback of the migration if needed.
// This structure is typical for task management systems, enabling tracking of tasks, their statuses, and assignment to users.
// The use of Sequelize's ENUM type for the status field ensures that only valid statuses can be assigned, enhancing data integrity.
// The 'createdAt' and 'updatedAt' fields are automatically managed by Sequelize, providing a record of when each task was created and last updated.
// The 'deletedAt' field allows for soft deletion, meaning tasks can be marked as deleted without being permanently removed from the database, which is useful for audit trails and recovery of deleted tasks.
// The migration script is designed to be run using Sequelize's migration tools, which handle the creation and management of database schemas in a structured way.
// This approach is beneficial for maintaining a clear history of changes to the database schema,
// allowing developers to track modifications over time and easily revert changes if necessary.
// The migration script follows best practices for database schema management, ensuring that the 'Tasks' table
// is created with the necessary fields and constraints to support a robust task management system.
// The use of Sequelize's migration system allows for version control of the database schema, making it
// easier to collaborate on database changes in a team environment and ensuring that all developers are working with
// the same database structure.
// The migration script is written in JavaScript, leveraging Sequelize's API to define the table structure
// and manage the migration process. This makes it easy to integrate with Node.js applications and other
// JavaScript-based tools, providing a consistent development experience across the stack.
// The 'Tasks' table is a fundamental part of many applications, especially those focused on project
// management, task tracking, or team collaboration. By defining this table in a migration script,
// developers can ensure that the necessary infrastructure is in place to support these features.
// The migration script can be executed using Sequelize's CLI tools, which handle the application of migrations