'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert('chat_messages', [
    // {
    //   senderId: 1,
    //   receiverId: 2,
    //   content: 'Hey Queen, just checking in!',
    //   status: 'sent',
    //   readAt: null,
    //   createdAt: new Date(),
    //   updatedAt: new Date(),
    // },
    // {
    //   senderId: 2,
    //   receiverId: 1,
    //   content: 'All good, just deployed the latest version! 👑',
    //   status: 'delivered',
    //   readAt: new Date(),
    //   createdAt: new Date(),
    //   updatedAt: new Date(),
    // },
  ]);
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete('chat_messages', null, {});
}
