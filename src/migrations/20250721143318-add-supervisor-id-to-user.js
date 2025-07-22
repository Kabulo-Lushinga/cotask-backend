export async function up(queryInterface, Sequelize) {
  await queryInterface.addColumn('Users', 'supervisor_id', {
    type: Sequelize.INTEGER,
    allowNull: true,
    references: {
      model: 'Users',
      key: 'id',
    },
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  });
}

export async function down(queryInterface) {
  await queryInterface.removeColumn('Users', 'supervisor_id');
}
