export default (sequelize, DataTypes) => {
  const ResetPassword = sequelize.define(
    'ResetPassword',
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
      token: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      expiresAt: {
        type: DataTypes.DATE,
        allowNull: false,
      },
    },
    {
      timestamps: true,
      paranoid: true,
      tableName: 'reset_passwords',
      indexes: [
        { fields: ['userId'] },
        { fields: ['token'] },
      ],
    }
  );

  return ResetPassword;
};
// This model defines a password reset token with fields for user ID, token string, and expiration date.
// It includes timestamps for creation and updates, and uses soft deletes (paranoid mode).