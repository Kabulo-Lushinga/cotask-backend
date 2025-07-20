'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('Users', 'password', {
      type: Sequelize.STRING,
      allowNull: false,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('Users', 'password');
  },
};
// This migration adds a 'password' column to the 'Users' table.
// The 'up' method defines the changes to apply, while the 'down' method defines how to revert those changes.
// The 'password' column is of type STRING and cannot be null.
// This migration is useful for adding password functionality to the user model in a Sequelize application.
// It ensures that the 'Users' table has a 'password' field for storing user passwords securely.
// The 'down' method removes the 'password' column, allowing for rollback if necessary.
// This is a common practice in database migrations to maintain flexibility and control over schema changes.