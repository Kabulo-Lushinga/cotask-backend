'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('chat_messages', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: Sequelize.INTEGER,
    },
    senderId: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    receiverId: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    content: {
      type: Sequelize.TEXT,
      allowNull: false,
    },
    status: {
      type: Sequelize.ENUM('sent', 'delivered', 'read'),
      defaultValue: 'sent',
    },
    readAt: {
      type: Sequelize.DATE,
      allowNull: true,
    },
    createdAt: Sequelize.DATE,
    updatedAt: Sequelize.DATE,
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable('chat_messages');
}
// This migration script creates a 'chat_messages' table with fields for message ID, sender ID, receiver ID, message content, status (sent, delivered, read), and an optional read timestamp.
// The 'senderId' and 'receiverId' fields reference the 'Users' table,