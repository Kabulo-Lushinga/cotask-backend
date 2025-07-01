export default (sequelize, DataTypes) => {
  const ChatMessage = sequelize.define(
    'ChatMessage',
    {
    //   senderId: {
    //     type: DataTypes.INTEGER,
    //     allowNull: false,
    //     references: {
    //       model: 'Users',
    //       key: 'id',
    //     },
    //     onDelete: 'CASCADE',
    //   },
    //   receiverId: {
    //     type: DataTypes.INTEGER,
    //     allowNull: false,
    //     references: {
    //       model: 'Users',
    //       key: 'id',
    //     },
    //     onDelete: 'CASCADE',
    //   },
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

  return ChatMessage;
};
// This model defines a ChatMessage entity with fields for sender ID, receiver ID, message content, status (sent, delivered, read), and an optional read timestamp.
// It includes timestamps for creation and updates, and does not use soft deletes (paranoid mode