import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const distDir = path.resolve(__dirname, 'dist');
const staticDir = fs.existsSync(path.join(distDir, 'index.html'))
  ? distDir
  : __dirname;
const port = Number(process.env.PORT) || 3000;

app.use(express.static(staticDir, { index: 'index.html' }));

app.get('*', (_req, res) => {
  res.sendFile(path.join(staticDir, 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Bareilly Pest Control server running on port ${port}`);
});
