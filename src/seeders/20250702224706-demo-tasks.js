'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert('Tasks', [
    // {
    //   title: 'Build authentication system',
    //   description: 'Implement login, register, and role-based access',
    //   status: 'in_progress',
    //   assigned_to: 1,
    //   due_date: new Date(Date.now() + 3 * 86400000),
    //   createdAt: new Date(),
    //   updatedAt: new Date(),
    //   deletedAt: null,
    // },
    // {
    //   title: 'Write documentation',
    //   description: 'API endpoints and database schema',
    //   status: 'pending',
    //   assigned_to: 2,
    //   due_date: new Date(Date.now() + 7 * 86400000),
    //   createdAt: new Date(),
    //   updatedAt: new Date(),
    //   deletedAt: null,
    // },
  ]);
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete('Tasks', null, {});
}
