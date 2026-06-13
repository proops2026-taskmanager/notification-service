import 'dotenv/config';
import app from './app';
import { startConsumer } from './consumer';
import { runMigrations } from './migrate';

const PORT = process.env.PORT ?? 3003;

runMigrations()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`notification-service listening on port ${PORT}`);
    });
    // Start Redis Stream consumer in the background after DB is ready
    startConsumer().catch((err) => {
      console.error('[consumer] Fatal error — exiting:', err);
      process.exit(1);
    });
  })
  .catch((err) => {
    console.error('[migrate] Fatal — exiting:', err);
    process.exit(1);
  });
