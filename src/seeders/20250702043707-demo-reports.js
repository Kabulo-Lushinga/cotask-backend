'use strict';

export async function up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert('Reports', [
    {
      type: 'admin',
      data: JSON.stringify({ summary: 'Monthly usage', issues: 2 }),
      generatedBy: 1,
      employeeId: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    },
    {
      type: 'employee',
      data: JSON.stringify({ performance: 'excellent', score: 95 }),
      generatedBy: 2,
      employeeId: 3,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    },
  ]);
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete('Reports', null, {});
}
// This script seeds the Reports table with two initial report records, one for an admin and one for an employee.
// The reports include data in JSON format, linking them to users via generatedBy and employeeId fields.
// The createdAt and updatedAt fields are set to the current date, and deletedAt is set to null, indicating that these records are active.
// The down function deletes all records from the Reports table, allowing for easy rollback of the seed data if necessary.
// This is useful for testing and development purposes, ensuring that the database can be reset to a clean state without any reports.
// The use of JSON for the data field allows for flexible storage of report information, accommodating various