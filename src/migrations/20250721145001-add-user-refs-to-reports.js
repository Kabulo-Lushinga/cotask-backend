export async function up(queryInterface, Sequelize) {
  // For MySQL
  const tableDescription = await queryInterface.describeTable('Reports');

  if (!tableDescription.generatedBy) {
    await queryInterface.addColumn('Reports', 'generatedBy', {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id',
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    });
  }

  if (!tableDescription.employeeId) {
    await queryInterface.addColumn('Reports', 'employeeId', {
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
}
