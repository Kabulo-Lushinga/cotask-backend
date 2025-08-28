import { Server } from 'socket.io';

const onlineUsers = new Map();

export const setupSockets = (server) => {
  const io = new Server(server, {
    cors: {
      origin: 'http://localhost:5173',
      methods: ['GET', 'POST'],
      credentials: true,
    },
  });

  io.on('connection', (socket) => {
    console.log(`🟢 Connected: ${socket.id}`);

    // --- CHAT EVENTS ---
   socket.on('joinChat', ({ type, id, otherUserId }) => {
      if (type === 'group') {
        socket.join(`chat:${id}`);
        console.log(`👥 ${socket.id} joined group chat:${id}`);
      } else {
        // private chats use a consistent room key for both participants
        const room = `chat:${[id, otherUserId].sort().join('-')}`;
        socket.join(room);
        console.log(`👥 ${socket.id} joined private chat:${room}`);
      }
    });


    socket.on('leaveChat', (conversationId) => {
      console.log(` ${socket.id} left chat:${conversationId}`);
      socket.leave(`chat:${conversationId}`);
    });

    // Handle incoming message
    socket.on('sendMessage', (msg) => {
      // msg should contain { conversationId, senderId, content, ... }
      console.log(` Message from ${msg.senderId} in chat:${msg.conversationId}`);

      // Broadcast to everyone in the chat room
      io.to(`chat:${msg.conversationId}`).emit('newMessage', msg);
    });

    // --- NOTIFICATION REGISTRATION ---
    socket.on('register', (userId) => {
      onlineUsers.set(userId, socket.id);
      console.log(` Registered user ${userId} to socket ${socket.id}`);
      console.log(' Online users map:', onlineUsers);
      
    });

    // --- HANDLE DISCONNECT ---
    socket.on('disconnect', () => {
      console.log(`🔴 Disconnected: ${socket.id}`);
      for (const [userId, socketId] of onlineUsers.entries()) {
        if (socketId === socket.id) {
          console.log(` Removing user ${userId} from online map`);
          onlineUsers.delete(userId);
          break;
        }
      }
    });
  });

  // --- NOTIFICATION EMITTER ---
  io.sendNotificationToUser = (userId, payload) => {
    const socketId = onlineUsers.get(userId);
    console.log(`📣 Trying to send to user ${userId}, socket ${socketId}`);
    if (socketId) {
      io.to(socketId).emit('new-notification', payload);
      console.log(` Sent real-time notification to user ${userId}`);
    } else {
      console.warn(` User ${userId} is not online. Notification not sent in real-time.`);
    }
  };

  return io;
};
