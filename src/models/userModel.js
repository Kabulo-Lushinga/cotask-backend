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
  
  //   User.associate = (models) => {
  //   User.hasMany(models.Task, { foreignKey: 'assigned_to' });
  //   User.hasMany(models.Comment, { foreignKey: 'user_id' });
  //   User.hasMany(models.Notification, { foreignKey: 'toUserId' });
  // };

  return User;
};
