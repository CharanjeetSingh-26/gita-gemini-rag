// verseService.js
// Handles all database queries for Gita verses

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/**
 * Search for the top 10 most relevant verses for a given query.
 *
 * How it works:
 * 1. Split the query into keywords (ignore short words like "the", "is")
 * 2. For each keyword, check if it appears in translation OR meaning
 * 3. Return up to 10 matching verses ordered by chapter and verse
 *
 * @param {string} query - The user's question
 * @returns {Array} - Up to 10 verse objects
 */
async function searchVerses(query) {
  // Break query into words, remove short ones (less than 3 chars)
  const keywords = query
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length >= 3)
    .slice(0, 8); // Use at most 8 keywords

  // If no usable keywords, return fallback verses
  if (keywords.length === 0) {
    return getFallbackVerses();
  }

  // Build a search condition for each keyword
  // A verse matches if ANY keyword appears in translation OR meaning
  const searchConditions = keywords.map((kw) => ({
    OR: [
      { translation: { contains: kw, mode: 'insensitive' } },
      { meaning:      { contains: kw, mode: 'insensitive' } },
    ],
  }));

  // Run the search - top 10 results
  const verses = await prisma.verse.findMany({
    where: { OR: searchConditions },
    orderBy: [
      { chapter: 'asc' },
      { verse:   'asc'  },
    ],
    take: 10, // Return top 10 relevant verses
  });

  // If nothing matched, use fallback
  if (verses.length === 0) {
    return getFallbackVerses();
  }

  return verses;
}

/**
 * Fallback: return 10 foundational verses when no keywords match.
 * These verses cover core Gita themes and work for most questions.
 */
async function getFallbackVerses() {
  return prisma.verse.findMany({
    where: {
      OR: [
        { chapter: 2, verse: 47 },  // Karma yoga - do your duty
        { chapter: 2, verse: 20 },  // Soul is eternal
        { chapter: 2, verse: 14 },  // Tolerate ups and downs
        { chapter: 3, verse: 19 },  // Act without attachment
        { chapter: 4, verse: 7  },  // Divine appears to restore dharma
        { chapter: 6, verse: 5  },  // Be your own best friend
        { chapter: 9, verse: 22 },  // Divine takes care of devotees
        { chapter: 12, verse: 13 }, // Qualities of a devotee
        { chapter: 18, verse: 65 }, // Think of Me
        { chapter: 18, verse: 66 }, // Surrender - the final teaching
      ],
    },
    orderBy: [{ chapter: 'asc' }, { verse: 'asc' }],
  });
}

module.exports = { searchVerses };
