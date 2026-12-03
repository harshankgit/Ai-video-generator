// Vercel serverless entry point for Express server
import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const app = express();

// Middleware
app.use(express.static(join(__dirname, '../public')));
app.use(express.json());

// API routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve static files
app.get('*', (req, res) => {
  res.sendFile(join(__dirname, '../public/index.html'));
});

export default app;
