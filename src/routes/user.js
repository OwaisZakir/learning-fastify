import { pipeline } from 'node:stream/promises';
import fs from 'node:fs';
import fastifyMultipart from '@fastify/multipart';
import { authHandler } from '../hooks/authHandler.js';

/**
 * Schema for creating a user
 */
const createUserSchema = {
  tags: ['User'],
  summary: 'Create a new user',
  body: {
    type: 'object',
    required: ['name', 'email', 'password'],
    properties: {
      name: { type: 'string' },
      email: { type: 'string' },
      password: { type: 'string' },
    },
  },
  response: {
    201: {
      description: 'User created successfully',
      type: 'object',
      properties: {
        id: { type: 'string' },
      },
    },
  },
};

async function userRouter(fastify) {
  /**
   * Register multipart plugin for file uploads
   */
  fastify.register(fastifyMultipart, {
    limits: {
      fileSize: 1_000_000, // 1MB
      files: 1,
    },
  });

  const userCollection = fastify.mongo.db.collection('users');

  // ------------------------
  // Create User
  // ------------------------
  fastify.post(
    '/api/user',
    { schema: createUserSchema },
    async (request, reply) => {
      const { name, email, password } = request.body;

      // ⚠️ Plain text password (learning purpose only)
      const result = await userCollection.insertOne({
        name,
        email,
        password,
      });

      reply.code(201);
      return { id: result.insertedId };
    }
  );

  // ------------------------
  // Get All Users / Search
  // ------------------------
  fastify.get(
    '/api/user',
    {
      schema: {
        tags: ['User'],
        summary: 'Get all users or search by name',
        querystring: {
          type: 'object',
          properties: {
            q: { type: 'string' },
          },
        },
      },
    },
    async (request) => {
      const { q } = request.query;
      const query = q ? { name: { $regex: q, $options: 'i' } } : {};

      return userCollection.find(query).toArray();
    }
  );

  // ------------------------
  // Get User by ID (Protected)
  // ------------------------
  fastify.get(
    '/api/user/:id',
    {
      preHandler: authHandler,
      schema: {
        tags: ['User'],
        summary: 'Get user by ID (Protected)',
        params: {
          type: 'object',
          properties: {
            id: { type: 'string' },
          },
        },
      },
    },
    async (request) => {
      // User info added by authHandler
      console.log('Authenticated user:', request.user);

      const id = new fastify.mongo.ObjectId(request.params.id);
      return userCollection.findOne({ _id: id });
    }
  );

  // ------------------------
  // File Upload
  // ------------------------
  fastify.post('/api/upload', async (request) => {
    const data = await request.file();

    await pipeline(
      data.file,
      fs.createWriteStream(`public/upload/${data.filename}`)
    );

    return {
      message: 'File uploaded successfully',
      filename: data.filename,
    };
  });
}

export default userRouter;
