'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert('reset_passwords', [
    // {
    //   userId: 1,
    //   token: 'abc123456',
    //   expiresAt: new Date(Date.now() + 1000 * 60 * 15), // 15 minutes from now
    //   createdAt: new Date(),
    //   updatedAt: new Date(),
    //   deletedAt: null,
    // }
  ]);
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete('reset_passwords', null, {});
}
