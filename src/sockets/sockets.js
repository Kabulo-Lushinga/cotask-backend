import { Server } from 'socket.io';

const onlineUsers = new Map();

export const setupSockets = (server) => {
  const io = new Server(server, {
    cors: {
      origin: 'http://localhost:5173', // Be specific (not '*') to avoid cross-origin issues
      methods: ['GET', 'POST'],
      credentials: true,
    },
  });

  io.on('connection', (socket) => {
    console.log(`🟢 Connected: ${socket.id}`);

    // --- Chat Events ---
    socket.on('joinChat', (conversationId) => {
      console.log(`👥 ${socket.id} joined chat:${conversationId}`);
      socket.join(`chat:${conversationId}`);
    });

    socket.on('leaveChat', (conversationId) => {
      console.log(`👤 ${socket.id} left chat:${conversationId}`);
      socket.leave(`chat:${conversationId}`);
    });

    // --- Notification Registration ---
    socket.on('register', (userId) => {
      onlineUsers.set(userId, socket.id);
      console.log(`✅ Registered user ${userId} to socket ${socket.id}`);
      console.log('🗺️ Online users map:', onlineUsers);
    });

    socket.on('disconnect', () => {
      console.log(`🔴 Disconnected: ${socket.id}`);
      for (const [userId, socketId] of onlineUsers.entries()) {
        if (socketId === socket.id) {
          console.log(`❌ Removing user ${userId} from online map`);
          onlineUsers.delete(userId);
          break;
        }
      }
    });
  });

  // --- Notification Emitter ---
  io.sendNotificationToUser = (userId, payload) => {
    const socketId = onlineUsers.get(userId);
    console.log(`📣 Trying to send to user ${userId}, socket ${socketId}`);
    if (socketId) {
      io.to(socketId).emit('new-notification', payload);
      console.log(`✅ Sent real-time notification to user ${userId}`);
    } else {
      console.warn(`⚠️ User ${userId} is not online. Notification not sent in real-time.`);
    }
  };

  return io;
};
