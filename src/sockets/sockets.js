import { Server } from 'socket.io';

export const setupSockets = (server) => {
  const io = new Server(server, {
    cors: { origin: '*', methods: ['GET', 'POST'] }
  });

  io.on('connection', (socket) => {
    console.log(`🟢 Connected: ${socket.id}`);

    socket.on('joinChat', (conversationId) => {
      socket.join(`chat:${conversationId}`);
    });

    socket.on('leaveChat', (conversationId) => {
      socket.leave(`chat:${conversationId}`);
    });

    socket.on('disconnect', () => {
      console.log(`🔴 Disconnected: ${socket.id}`);
    });
  });

  return io;
};
