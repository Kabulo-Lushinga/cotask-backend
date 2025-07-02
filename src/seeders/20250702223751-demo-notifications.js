'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert('Notifications', [
    // {
    //   toUserId: 1,
    //   title: 'Task Assigned',
    //   message: 'You have been assigned a new task: Fix login bug',
    //   read: false,
    //   createdAt: new Date(),
    //   updatedAt: new Date(),
    // },
    // {
    //   toUserId: 2,
    //   title: 'Task Completed',
    //   message: 'Task "Update API docs" has been marked as completed.',
    //   read: true,
    //   createdAt: new Date(),
    //   updatedAt: new Date(),
    // }
  ]);
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete('Notifications', null, {});
}
