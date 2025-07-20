'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert('chat_groups', [
    {
      name: 'Engineering Team',
      description: 'All engineers group chat',
      type: 'private',
      createdBy: 1, // Make sure user with ID 1 exists
      icon: 'group-icon1.png',
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    },
    {
      name: 'Announcements',
      description: 'Company-wide announcements',
      type: 'public',
      createdBy: 2,
      icon: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    },
  ]);
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete('chat_groups', null, {});
}
