'use strict';

export default {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('chat_messages', 'groupId', {
      type: Sequelize.INTEGER,
      allowNull: true, // Nullable for private messages
      references: {
        model: 'chat_groups', // target table
        key: 'id',
      },
      onDelete: 'CASCADE',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('chat_messages', 'groupId');
  },
};
// This migration adds a nullable groupId column to the chat_messages table to support group messages.