export default (sequelize, DataTypes) => {
  const ChatGroup = sequelize.define(
    'ChatGroup',
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      type: {
        type: DataTypes.ENUM('public', 'private'),
        defaultValue: 'private',
        allowNull: false,
      },
      createdBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      icon: {
        type: DataTypes.STRING, // e.g., file path or image URL
        allowNull: true,
      },
    },
    {
      timestamps: true,
      paranoid: true,
      tableName: 'chat_groups',

    }
  );

  return ChatGroup;
};
// This model defines a ChatGroup entity with fields for name, description, type (public/private), creator ID, and an optional icon.