// seeders/20250721-seed-users.js
export async function up(queryInterface, Sequelize) {
  const password = await import('bcrypt').then(b => b.hash('password123', 10));

  // Admin
  const admin = {
    name: 'Admin User',
    email: 'admin@example.com',
    password,
    role: 'admin',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  // Supervisors
  const supervisor1 = {
    name: 'Supervisor One',
    email: 'supervisor1@example.com',
    password,
    role: 'supervisor',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const supervisor2 = {
    name: 'Supervisor Two',
    email: 'supervisor2@example.com',
    password,
    role: 'supervisor',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  // Insert admin + supervisors
  const [adminResult, sup1Result, sup2Result] = await queryInterface.bulkInsert(
    'Users',
    [admin, supervisor1, supervisor2],
    { returning: true }
  );

  // Employees assigned to supervisors
  const employees = [
    {
      name: 'Employee A',
      email: 'employeeA@example.com',
      password,
      role: 'employee',
      supervisor_id: sup1Result.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Employee B',
      email: 'employeeB@example.com',
      password,
      role: 'employee',
      supervisor_id: sup1Result.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Employee C',
      email: 'employeeC@example.com',
      password,
      role: 'employee',
      supervisor_id: sup2Result.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  await queryInterface.bulkInsert('Users', employees);
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.bulkDelete('Users', null, {});
}
