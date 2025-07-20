export default (sequelize, DataTypes) => {
  const Favorite = sequelize.define('Favorite', {
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    taskId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    collectionId: {
      type: DataTypes.INTEGER,
      allowNull: true, // null = no collection (general saved)
    }
  });

  return Favorite;
};
