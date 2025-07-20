'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert('Users', [
    {
      email: 'queen@example.com',
      password: 'hashedpassword123', // Make sure to hash in real cases!
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      email: 'dev@example.com',
      password: 'secure1234',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ], {});
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.bulkDelete('Users', null, {});
}
// This script seeds the Users table with two initial user records.