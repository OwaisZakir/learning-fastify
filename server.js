import Fastify from 'fastify';
import fastifyMongodb from '@fastify/mongodb';
import userRouter from './src/routes/user.js';

// Create Fastify instance with logger enabled
const fastify = Fastify({
  logger: true,
});

// Register MongoDB plugin
fastify.register(fastifyMongodb, {
  forceClose: true,
  url: process.env.MONGODB_URI || 'mongodb://localhost:27017/auth-service',
});

// Root route
fastify.get('/', async () => {
  return { message: 'Welcome To Auth Service!' };
});

// Register user routes
fastify.register(userRouter);

// Start server
const startServer = async () => {
  const PORT = process.env.PORT || 3000;

  try {
    await fastify.listen({ port: PORT });
    fastify.log.info(`Server running on port ${PORT}`);
  } catch (error) {
    fastify.log.error(error);
    process.exit(1);
  }
};

startServer();
