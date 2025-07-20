// export async function up(queryInterface, Sequelize) {
//   await queryInterface.sequelize.query(`
//     ALTER TABLE Users
//     ADD COLUMN fullName VARCHAR(255) AFTER id,
//     ADD COLUMN fullNameUpdatedAt DATETIME AFTER fullName;
//   `);
// }

// export async function down(queryInterface, Sequelize) {
//   await queryInterface.sequelize.query(`
//     ALTER TABLE Users
//     DROP COLUMN fullName,
//     DROP COLUMN fullNameUpdatedAt;
//   `);
// }
