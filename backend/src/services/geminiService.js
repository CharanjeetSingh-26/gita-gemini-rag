// geminiService.js
// Handles communication with Google Gemini API

const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini with our API key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Generate an answer using Gemini, based ONLY on the provided verses.
 *
 * This is the "Generation" part of RAG (Retrieval-Augmented Generation).
 * We pass in the 10 retrieved verses as context so Gemini can't make things up.
 *
 * @param {string} userQuery - The user's question
 * @param {Array}  verses    - The 10 verses retrieved from PostgreSQL
 * @returns {string} - Gemini's response
 */
async function generateAnswer(userQuery, verses) {
  // Use Gemini 1.5 Flash - fast and free tier friendly
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  // Format the verses into readable text for the prompt
  const versesText = verses
    .map((v, i) => {
      return (
        `Verse ${i + 1} — Chapter ${v.chapter}, Verse ${v.verse}:\n` +
        `Sanskrit: ${v.text}\n` +
        `Translation: ${v.translation}\n` +
        `Meaning: ${v.meaning}`
      );
    })
    .join('\n\n---\n\n');

  // The full prompt we send to Gemini
  const prompt = `You are a wise and compassionate guide to the Bhagavad Gita.

A user has asked: "${userQuery}"

Below are the ${verses.length} most relevant verses from the Bhagavad Gita to answer this question:

${versesText}

INSTRUCTIONS:
1. Answer the user's question using ONLY the verses provided above.
2. Cite specific verses in your answer (e.g., "As Chapter 2, Verse 47 says...").
3. If multiple verses address the same point, synthesize them into one clear idea.
4. Keep your answer between 200 and 350 words — thorough but focused.
5. Use a warm, practical, and encouraging tone.
6. Do NOT add teachings or claims not present in the verses above.
7. If the verses don't fully answer the question, say so honestly.
8. Also explain the real perspective of all the verses generated. 

Now answer the question:`;

  // Call Gemini
  const result = await model.generateContent(prompt);
  const response = result.response;

  return response.text();
}

module.exports = { generateAnswer };
