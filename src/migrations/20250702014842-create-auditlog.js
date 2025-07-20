'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('audit_logs', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: Sequelize.INTEGER,
    },
    userId: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    action: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    module: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    targetId: {
      type: Sequelize.INTEGER,
      allowNull: true,
    },
    metadata: {
      type: Sequelize.JSON,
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
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable('audit_logs');
}
// This migration script creates an 'audit_logs' table with fields for audit log ID, user ID, action type, module name, target ID, metadata, and timestamps for creation and update.
// The 'userId' field references the 'Users' table, allowing tracking of which user