'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert('Favorites', [
    // {
    //   userId: 1,
    //   taskId: 2,
    //   collectionId: null,
    //   createdAt: new Date(),
    //   updatedAt: new Date(),
    // },
    // {
    //   userId: 1,
    //   taskId: 3,
    //   collectionId: 1, // e.g. "Dev Tutorials"
    //   createdAt: new Date(),
    //   updatedAt: new Date(),
    // }
  ]);
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete('Favorites', null, {});
}
