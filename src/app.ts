import express from 'express';

const app = express();

// The version this copy was built as (set by the pipeline), or 'development' locally.
function currentVersion(): string {
  return process.env.APP_VERSION ?? 'development';
}

app.get('/', (_request, response) => {
  const version = currentVersion();

  response.type('html').send(`
    <h1>CI/CD Lab</h1>
    <p>The application is running.</p>
    <p>Version ${version}</p>
  `);
});

app.get('/api/health', (_request, response) => {
  response.json({
    status: 'ok',
  });
});

app.get('/api/version', (_request, response) => {
  response.json({
    version: currentVersion(),
  });
});

export default app;
