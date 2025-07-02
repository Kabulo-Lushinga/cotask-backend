'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert('FavoriteCollections', [
    {
      name: 'Dev Tutorials',
      userId: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    },
    {
      name: 'Inspiration Snippets',
      userId: 2,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    },
  ]);
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete('FavoriteCollections', null, {});
}
