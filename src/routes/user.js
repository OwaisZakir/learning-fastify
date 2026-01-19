// Schema for request & response validation
const createUserSchema = {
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
      type: 'object',
      properties: {
        id: { type: 'string' },
      },
    },
  },
};

async function userRouter(fastify, options) {
  const userCollection = fastify.mongo.db.collection('users');

  // Create a new user
  fastify.post(
    '/api/user',
    { schema: createUserSchema },
    async (request, reply) => {
      const { name, email, password } = request.body;

      // ⚠️ Do NOT store plain passwords in production
      // TODO: Hash password before saving
      const result = await userCollection.insertOne({
        name,
        email,
        password,
      });

      reply.code(201);
      return { id: result.insertedId };
    }
  );

  // Get all users or search by name
  fastify.get('/api/user', async (request) => {
    const { q } = request.query;

    const query = q ? { name: { $regex: q, $options: 'i' } } : {};

    return userCollection.find(query).toArray();
  });

  // Get single user by ID
  fastify.get('/api/user/:id', async (request) => {
    const id = new fastify.mongo.ObjectId(request.params.id);
    return userCollection.findOne({ _id: id });
  });
}

export default userRouter;
