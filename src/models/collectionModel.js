export default (sequelize, DataTypes) => {
  const Collection = sequelize.define(
    'FavoriteCollection', 
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      timestamps: true,
      paranoid: true,
      tableName: 'FavoriteCollections', 
    }
  );

  return Collection;
};
