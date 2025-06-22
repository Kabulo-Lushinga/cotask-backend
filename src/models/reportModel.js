export default (sequelize, DataTypes) => {
  const Report = sequelize.define('Report', {
    type: {
      type: DataTypes.ENUM('admin', 'employee'),
      allowNull: false,
    },
    data: {
      type: DataTypes.JSON,
      allowNull: false,
    },
    generatedBy: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    employeeId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    }
  });

  return Report;
};
