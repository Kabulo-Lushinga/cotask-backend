// export default (sequelize, DataTypes) => {
//   const Collection = sequelize.define(
//     'FavoriteCollection', 
//     {
//       name: {
//         type: DataTypes.STRING,
//         allowNull: false,
//       },
//       userId: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//       },
//     },
//     {
//       timestamps: true,
//       paranoid: true,
//       tableName: 'FavoriteCollections', 
//     }
//   );

//   Collection.associate = (models) => {
//     Collection.belongsTo(models.User, { foreignKey: 'userId' });
//     Collection.belongsToMany(models.Task, {
//       through: models.Favorite,
//       foreignKey: 'collectionId',
//       otherKey: 'taskId',
//     });
//   };

//   return Collection;
// };
