// src/hooks/authHandler.js

/**
 * Dummy token validation function
 * This is ONLY for learning Fastify hooks
 */
export const validateToken = () => {
  return new Promise((resolve, reject) => {
    // Simulate token validation
    const isTokenValid = true;

    if (isTokenValid) {
      resolve({
        userId: '1243',
      });
    } else {
      reject(new Error('Invalid Token'));
    }
  });
};

/**
 * Fastify preHandler hook for authentication
 */
export const authHandler = (request, reply, done) => {
  console.log('Checking Auth.....');

  validateToken()
    .then((user) => {
      // Attach authenticated user to request
      request.user = user;
      done();
    })
    .catch((err) => {
      reply.code(401);
      done(err);
    });
};
