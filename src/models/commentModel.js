export default (sequelize, DataTypes) => {
  const Comment = sequelize.define(
    'Comment',
    {
      content: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      taskId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      paranoid: true,
      timestamps: true,
      tableName: 'Comments',
    }
  );

  return Comment;
};
// This model defines a Comment entity with fields for content, task ID, and user ID.
// It includes timestamps for creation and updates, and uses soft deletes (paranoid mode).