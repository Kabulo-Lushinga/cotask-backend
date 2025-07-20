'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert('Comments', [
    // {
    //   content: 'This task looks good. Almost done!',
    //   taskId: 1,
    //   userId: 2,
    //   createdAt: new Date(),
    //   updatedAt: new Date(),
    //   deletedAt: null,
    // },
    // {
    //   content: 'Please make sure to update the documentation.',
    //   taskId: 1,
    //   userId: 3,
    //   createdAt: new Date(),
    //   updatedAt: new Date(),
    //   deletedAt: null,
    // },
  ]);
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete('Comments', null, {});
}
