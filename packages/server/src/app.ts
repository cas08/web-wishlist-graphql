import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import jwt from 'jsonwebtoken';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { env } from './config/env.js';
import { apiRouter } from './routes';
import { errorMiddleware } from './middleware/error.middleware.js';
import { typeDefs } from './graphql/typeDefs.js';
import { resolvers } from './graphql/resolvers.js';

async function createApp() {
  const app = express();

  // security part:
  app.use(helmet()); // library for security reasons
  app.use(
      rateLimit({ windowMs: 15 * 60 * 1000,
        max: env.NODE_ENV === 'development' ? 1000 : 100
      }) as express.RequestHandler,
  );
  app.use(cors({ origin: env.CLIENT_URL, credentials: true }));

  // parsers
  app.use(express.json());
  app.use(cookieParser());

  // REST API
  app.use('/api/v1', apiRouter);

  // GraphQL
  if (env.ENABLE_GRAPHQL) {
    const apolloServer = new ApolloServer({ typeDefs, resolvers });
    await apolloServer.start();

    app.use(
      '/graphql',
      expressMiddleware(apolloServer as any, {
        context: async ({ req, res }) => {
          let user = null;
          const token =
            (req as any).cookies?.accessToken ||
            req.headers.authorization?.split(' ')[1];

          if (token) {
            try {
              user = jwt.verify(token, env.JWT_SECRET as jwt.Secret) as {
                userId: string;
                role: string;
              };
            } catch {
              // Invalid token — proceed unauthenticated
            }
          }
          return { user, res };
        },
      }) as unknown as express.RequestHandler,
    );

    console.log('GraphQL enabled at /graphql');
  } else {
    console.log('GraphQL disabled (ENABLE_GRAPHQL=false)');
  }

  app.use(errorMiddleware);

  return app;
}

export default createApp
