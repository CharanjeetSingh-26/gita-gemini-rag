// api.js - Helper for talking to our backend

import axios from 'axios';

// Point all requests to our Express server
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 40000, // 40s — Gemini can take a moment
});

/**
 * Send the user's question to the backend.
 * Returns { answer, verses, query } on success.
 */
export async function askGita(query) {
  const response = await api.post('/query', { query });
  return response.data;
}
