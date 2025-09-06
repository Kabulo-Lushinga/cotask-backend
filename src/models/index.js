import Sequelize from 'sequelize';
import sequelize from '../config/db.js';

// Importing models
import UserModel from './userModel.js';
import TaskModel from './taskModel.js';
import CommentModel from './commentModel.js';
import NotificationModel from './notificationModel.js';
import FavoriteModel from './favoriteModel.js';
import CollectionModel from './collectionModel.js';
import reportModel from './reportModel.js';
import PasswordResetTokenModel from './passwordResetTokenModel.js';
import chatGroupModel from './chatGroupModel.js';
import chatGroupMemberModel from './chatGroupMemberModel.js';
import chatMessageModel from './chatMessageModel.js';
import auditLogModel from './auditLogModel.js';

// Initialize models
const User = UserModel(sequelize, Sequelize.DataTypes);
const Task = TaskModel(sequelize, Sequelize.DataTypes);
const Comment = CommentModel(sequelize, Sequelize.DataTypes);
const Favorite = FavoriteModel(sequelize, Sequelize.DataTypes);
const Notification = NotificationModel(sequelize, Sequelize.DataTypes);
const Collection = CollectionModel(sequelize, Sequelize.DataTypes);
const Report = reportModel(sequelize, Sequelize.DataTypes);
const PasswordReset = PasswordResetTokenModel(sequelize, Sequelize.DataTypes);
const ChatMessage = chatMessageModel(sequelize, Sequelize.DataTypes);
const ChatGroup = chatGroupModel(sequelize, Sequelize.DataTypes);
const GroupMember = chatGroupMemberModel(sequelize, Sequelize.DataTypes);
const AuditLog = auditLogModel(sequelize, Sequelize.DataTypes);
// User associations
User.hasMany(Task, { foreignKey: 'assigned_to' });
Task.belongsTo(User, { foreignKey: 'assigned_to' });

User.hasMany(Comment, { foreignKey: 'user_id' });
Comment.belongsTo(User, { foreignKey: 'user_id' });

Task.hasMany(Comment, { foreignKey: 'task_id' });
Comment.belongsTo(Task, { foreignKey: 'task_id' });

User.hasMany(Notification, { foreignKey: 'toUserId' });
Notification.belongsTo(User, { foreignKey: 'toUserId' });

User.hasMany(Favorite, { foreignKey: 'userId' });
Favorite.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Collection, { foreignKey: 'userId' });
Collection.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Report, { foreignKey: 'generatedBy' });
Report.belongsTo(User, { foreignKey: 'generatedBy' });

User.hasMany(PasswordReset, { foreignKey: 'userId' });
PasswordReset.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(AuditLog, { foreignKey: 'userId' });
AuditLog.belongsTo(User, { foreignKey: 'userId' });

// A user can send many messages
User.hasMany(ChatMessage, { foreignKey: 'senderId', as: 'sentMessages' });

// --- GroupMember (missing piece) ---
// Many-to-many between Users and ChatGroups
User.belongsToMany(ChatGroup, {
  through: GroupMember,
  foreignKey: 'userId',
  as: 'chatGroups',
});
ChatGroup.belongsToMany(User, {
  through: GroupMember,
  foreignKey: 'groupId',
  as: 'members',
});

// Direct access to GroupMember rows
GroupMember.belongsTo(User, { foreignKey: 'userId', as: 'user' });
GroupMember.belongsTo(ChatGroup, { foreignKey: 'groupId', as: 'group' });
User.hasMany(GroupMember, { foreignKey: 'userId', as: 'groupMemberships' });
ChatGroup.hasMany(GroupMember, { foreignKey: 'groupId', as: 'memberships' });


// A user can send many private messages
// User.hasMany(ChatMessage, { foreignKey: 'senderId', as: 'sentMessages' });
User.hasMany(ChatMessage, { foreignKey: 'receiverId', as: 'receivedMessages' });

// ChatMessage belongs to sender and receiver
ChatMessage.belongsTo(User, { foreignKey: 'senderId', as: 'sender' });
ChatMessage.belongsTo(User, { foreignKey: 'receiverId', as: 'receiver' });

// ChatMessage belongs to a group (nullable for private messages)
ChatGroup.hasMany(ChatMessage, { foreignKey: 'groupId', as: 'messages' });
ChatMessage.belongsTo(ChatGroup, { foreignKey: 'groupId', as: 'group' });
// This allows fetching all messages in a group
// Export everything
const db = {
  sequelize,
  Sequelize,
  User,
  Task,
  Favorite,
  Comment,
  Notification,
  Collection,
  Report,
  PasswordReset,
  ChatMessage,
  ChatGroup,
  GroupMember,
  AuditLog, 
};

export default db;