export default (sequelize, DataTypes) => {
  const AuditLog = sequelize.define(
    'AuditLog',
    {
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      action: {
        type: DataTypes.STRING, // e.g., 'create', 'update', 'delete', 'login'
        allowNull: false,
      },
      module: {
        type: DataTypes.STRING, // e.g., 'Task', 'Comment', 'User'
        allowNull: false,
      },
      targetId: {
        type: DataTypes.INTEGER,
        allowNull: true, // e.g., ID of the affected record
      },
      metadata: {
        type: DataTypes.JSON,
        allowNull: true, // additional context (like before/after values)
      },
    },
    {
      timestamps: true,
      paranoid: false,
      tableName: 'audit_logs',
  
    }
  );

  return AuditLog;
};
// This model defines an AuditLog entity that records actions performed by users on various modules of the application.
// It includes fields for user ID, action type, module name, target ID (the affected