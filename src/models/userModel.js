export default (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
      validate: { isEmail: true },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
    type: DataTypes.ENUM('admin', 'employee', 'supervisor'),
      defaultValue: 'employee',
      allowNull: false,
    }
  });

  return User;
};
