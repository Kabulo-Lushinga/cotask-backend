'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert('audit_logs', [
    {
      userId: 1,
      action: 'create',
      module: 'Task',
      targetId: 5,
      metadata: JSON.stringify({ title: 'Initial task creation' }),
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      userId: 1,
      action: 'update',
      module: 'User',
      targetId: 1,
      metadata: JSON.stringify({ before: { role: 'user' }, after: { role: 'admin' } }),
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.bulkDelete('audit_logs', null, {});
}
