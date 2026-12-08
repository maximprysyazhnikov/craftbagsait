import express from 'express';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';

const dist = fileURLToPath(new URL('./dist/', import.meta.url));
const index = fileURLToPath(new URL('./dist/index.html', import.meta.url));
if (!existsSync(index)) throw new Error('Run npm run build before npm start.');

const app = express();
app.disable('x-powered-by');
app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use(express.static(dist, { index: false }));
app.get('*', (req, res) => {
  if (req.path.startsWith('/assets/') || /\.[^/]+$/.test(req.path)) {
    return res.sendStatus(404);
  }
  res.set('Cache-Control', 'no-cache').sendFile(index);
});

const server = app.listen(Number(process.env.PORT || 3000), '0.0.0.0', () => {
  console.log(`Craftbags site listening on port ${server.address().port}`);
});
for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 10000).unref();
  });
}
