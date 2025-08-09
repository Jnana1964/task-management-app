import {configureGenkit} from 'genkit';
import next from '@genkit-ai/next';

configureGenkit({
  plugins: [
    next({
      // No flows are needed for this simplified client-side implementation.
    }),
  ],
  // Log errors to the console.
  logLevel: 'debug',
  // Perform OpenTelemetry instrumentation and enable traces.
  enableTracing: true,
});
