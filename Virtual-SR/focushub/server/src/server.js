const app = require('./app');
const logger = require('./config/logger');
const prisma = require('./config/database');
const { Server } = require('socket.io');
const http = require('http');
const { registerSocketHandlers } = require('./socket');

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

// Socket.IO setup with JWT auth
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Register all Socket.IO handlers
registerSocketHandlers(io);

server.listen(PORT, () => {
  logger.info(`FocusHub server running on port ${PORT}`);
});

// Graceful shutdown — close DB connections before exit
const shutdown = async (signal) => {
  logger.info(`${signal} received. Shutting down gracefully...`);
  server.close(async () => {
    await prisma.$disconnect();
    logger.info('Server closed.');
    process.exit(0);
  });
  // Force exit after 5s if graceful shutdown hangs
  setTimeout(() => process.exit(1), 5000);
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

// Catch unhandled rejections — log and exit (SECURITY-15)
process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled promise rejection', { reason });
  process.exit(1);
});
