// models/chatMessageModel.js
export default (sequelize, DataTypes) => {
  const ChatMessage = sequelize.define(
    'ChatMessage',
    {
      senderId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      receiverId: {
        type: DataTypes.INTEGER,
        allowNull: true, 
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      groupId: {
        type: DataTypes.INTEGER,
        allowNull: true, 
        references: {
          model: 'chat_groups',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      content: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('sent', 'delivered', 'read'),
        defaultValue: 'sent',
      },
      readAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      timestamps: true,
      paranoid: false,
      tableName: 'chat_messages',
    }
  );

  // Associations
  ChatMessage.associate = (models) => {
    // Sender (user who sent the message)
    ChatMessage.belongsTo(models.User, {
      foreignKey: 'senderId',
      as: 'sender',
    });

    // Receiver (for private messages)
    ChatMessage.belongsTo(models.User, {
      foreignKey: 'receiverId',
      as: 'receiver',
    });

    // Group (for group messages)
    ChatMessage.belongsTo(models.ChatGroup, {
      foreignKey: 'groupId',
      as: 'group',
    });
  };

  return ChatMessage;
};
// This model defines a ChatMessage entity with fields for sender, receiver, group, content, status, and timestamps.
// It supports both private and group messages through nullable foreign keys.