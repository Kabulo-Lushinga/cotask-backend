'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('chat_groups', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: Sequelize.INTEGER,
    },
    name: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    description: {
      type: Sequelize.TEXT,
      allowNull: true,
    },
    type: {
      type: Sequelize.ENUM('public', 'private'),
      allowNull: false,
      defaultValue: 'private',
    },
    createdBy: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    icon: {
      type: Sequelize.STRING,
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
  await queryInterface.dropTable('chat_groups');
}
// This migration script creates a 'chat_groups' table with fields for group ID, name, description, type (public/private), creator ID, icon, and timestamps for creation, update, and deletion.
// The 'createdBy' field references the 'Users' table, allowing tracking of which user