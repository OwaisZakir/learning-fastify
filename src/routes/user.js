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
  const userCollection = fastify.mongo.db.collection('users');

  // Create user
  fastify.post(
    '/api/user',
    { schema: createUserSchema },
    async (request, reply) => {
      const { name, email, password } = request.body;

      // ⚠️ Plain text password (learning purpose only)
      const result = await userCollection.insertOne({ name, email, password });

      reply.code(201);
      return { id: result.insertedId };
    }
  );

  // Get users (with optional search)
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

  // Get user by ID
  fastify.get(
    '/api/user/:id',
    {
      schema: {
        tags: ['User'],
        summary: 'Get user by ID',
        params: {
          type: 'object',
          properties: {
            id: { type: 'string' },
          },
        },
      },
    },
    async (request) => {
      const id = new fastify.mongo.ObjectId(request.params.id);
      return userCollection.findOne({ _id: id });
    }
  );
}

export default userRouter;
