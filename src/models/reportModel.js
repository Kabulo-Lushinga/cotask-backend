export default (sequelize, DataTypes) => {
  const Report = sequelize.define(
    'Report',
    {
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
        allowNull: false,
      },
      employeeId: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      paranoid: true,
      timestamps: true,
      tableName: 'Reports',
    }
  );

  Report.associate = (models) => {
    // The user who generated the report
    Report.belongsTo(models.User, {
      foreignKey: 'generatedBy',
      as: 'generator',
      onDelete: 'CASCADE',
    });

    // The employee the report is about (optional)
    Report.belongsTo(models.User, {
      foreignKey: 'employeeId',
      as: 'employee',
      onDelete: 'SET NULL',
    });
  };

  return Report;
};
