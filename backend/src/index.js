// index.js - Starts the Express server
// Run with: npm run dev

require('dotenv').config(); // Load .env variables first

const express = require('express');
const cors    = require('cors');
const routes  = require('./routes/api');

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────────

// Allow requests from our React frontend
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'],
}));

// Parse incoming JSON bodies
app.use(express.json());

// Simple request logger so we can see what's happening
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.path}`);
  next();
});

// ── Routes ────────────────────────────────────────────────────

// All API routes are prefixed with /api
app.use('/api', routes);

// Root route - just a welcome message
app.get('/', (req, res) => {
  res.json({ message: '🕉️ Bhagavad Gita AI Guide API is running' });
});

// ── Start Server ─────────────────────────────────────────────

app.listen(PORT, () => {
  console.log('\n' + '─'.repeat(45));
  console.log('🕉️  Bhagavad Gita AI Guide — Backend');
  console.log('─'.repeat(45));
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log(`❤️  Health check: http://localhost:${PORT}/api/health`);
  console.log('─'.repeat(45) + '\n');
});
