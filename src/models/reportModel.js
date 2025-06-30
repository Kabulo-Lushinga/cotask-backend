// export default (sequelize, DataTypes) => {
//   const Report = sequelize.define(
//     'Report',
//     {
//       type: {
//         type: DataTypes.ENUM('admin', 'employee'),
//         allowNull: false,
//       },
//       data: {
//         type: DataTypes.JSON,
//         allowNull: false,
//       },
//       generatedBy: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//       },
//       employeeId: {
//         type: DataTypes.INTEGER,
//         allowNull: true,
//       },
//     },
//     {
//       paranoid: true,
//       timestamps: true,
//     }
//   );

// //   Report.associate = (models) => {
// //    Report.belongsTo(models.User, {
// //   foreignKey: 'generatedBy',
// //   as: 'generatedByUser',
// // });

// // Report.belongsTo(models.User, {
// //   foreignKey: 'employeeId',
// //   as: 'employeeUser',
// // });

// //   };

//   return Report;
// };
// // This model defines the Report entity with fields for type, data, who generated it, and optionally which employee it pertains to.
// // It also sets up associations with the User model for both the generator and the employee (if applicable).