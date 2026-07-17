// queryController.js
// Handles the POST /api/query request

const { searchVerses }   = require('../services/verseService');
const { generateAnswer } = require('../services/geminiService');

/**
 * Main handler for a user query.
 *
 * Steps:
 * 1. Validate the input
 * 2. Search database for top 10 relevant verses
 * 3. Send those verses + question to Gemini
 * 4. Return the answer + verses to the frontend
 */
async function handleQuery(req, res) {
  try {
    // Step 1: Get and validate the query
    const { query } = req.body;

    if (!query || query.trim() === '') {
      return res.status(400).json({ error: 'Please enter a question.' });
    }

    if (query.trim().length > 500) {
      return res.status(400).json({ error: 'Question is too long (max 500 characters).' });
    }

    const cleanQuery = query.trim();
    console.log(`\n📨 Query: "${cleanQuery}"`);

    // Step 2: Search for relevant verses in PostgreSQL
    console.log('🔍 Searching verses...');
    const verses = await searchVerses(cleanQuery);
    console.log(`✅ Found ${verses.length} verses`);

    // Step 3: Generate answer using Gemini
    console.log('🤖 Asking Gemini...');
    const answer = await generateAnswer(cleanQuery, verses);
    console.log('✅ Got answer from Gemini\n');

    // Step 4: Send response back to frontend
    return res.status(200).json({
      success: true,
      query:   cleanQuery,
      answer:  answer,
      verses:  verses,   // Include all 10 verses so frontend can show them
    });

  } catch (err) {
    console.error('❌ Error:', err.message);

    // Give a helpful error message
    if (err.message?.includes('API_KEY')) {
      return res.status(503).json({ error: 'Gemini API key is invalid. Check your .env file.' });
    }

    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
}

module.exports = { handleQuery };
