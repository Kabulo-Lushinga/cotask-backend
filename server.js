import http from 'http';
import app from './src/app.js';
import config from './src/config/config.js';
import { setupSockets } from './src/sockets/sockets.js'; // Make sure this path is correct

const PORT = config.port || 3000;

// Create HTTP server manually
const server = http.createServer(app);

// Attach Socket.IO
const io = setupSockets(server);

// Make io available to all routes
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Start server
server.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

// Optional: handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('💥 Unhandled Rejection:', err.message);
  server.close(() => process.exit(1));
});
