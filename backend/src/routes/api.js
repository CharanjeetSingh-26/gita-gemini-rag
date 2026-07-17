// api.js - Defines all API routes

const express    = require('express');
const router     = express.Router();
const { handleQuery } = require('../controllers/queryController');

// POST /api/query  →  main endpoint (search + generate)
router.post('/query', handleQuery);

// GET /api/health  →  quick check that server is running
router.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Gita AI Guide is running 🕉️' });
});

module.exports = router;
