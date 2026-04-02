import createApp from './app.js';
import { env } from './config/env.js';

async function main() {
  const app = await createApp();
  const port = Number(env.PORT);

  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
    console.log(`REST API: http://localhost:${port}/api/v1`);
    if (env.ENABLE_GRAPHQL) {
      console.log(`GraphQL:  http://localhost:${port}/graphql`);
    }
  });
}

main().catch(console.error);
