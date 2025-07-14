export async function up(queryInterface, Sequelize) {
  // Use raw query to move `name` column after `id`
  await queryInterface.sequelize.query(`
    ALTER TABLE Users 
    MODIFY COLUMN name VARCHAR(255) AFTER id;
  `);
}

export async function down(queryInterface, Sequelize) {
  // Optional: Move name back to end (not always needed)
  await queryInterface.sequelize.query(`
    ALTER TABLE Users 
    MODIFY COLUMN name VARCHAR(255) AFTER email;
  `);
}
