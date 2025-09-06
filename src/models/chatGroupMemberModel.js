// src/models/ChatGroupMember.js
export default (sequelize, DataTypes) => {
  const ChatGroupMember = sequelize.define('ChatGroupMember', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    groupId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'ChatGroups', key: 'id' },
      onDelete: 'CASCADE',
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'Users', key: 'id' },
      onDelete: 'CASCADE',
    },
    role: {
      type: DataTypes.ENUM('member', 'admin'),
      defaultValue: 'member',
    },
  });

  ChatGroupMember.associate = (models) => {
    ChatGroupMember.belongsTo(models.ChatGroup, { foreignKey: 'groupId', as: 'group' });
    ChatGroupMember.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });

    // optional: if you want reverse relations
    models.ChatGroup.hasMany(ChatGroupMember, { foreignKey: 'groupId', as: 'memberships' });
    models.User.hasMany(ChatGroupMember, { foreignKey: 'userId', as: 'groupMemberships' });
  };

  return ChatGroupMember;
};
