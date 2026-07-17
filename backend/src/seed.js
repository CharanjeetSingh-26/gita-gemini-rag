// seed.js - Fills the database with all 701 Bhagavad Gita verses
// Run with: npm run db:seed

const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...\n');

  // Read the JSON file (it sits one level up from src/)
  const filePath = path.join(__dirname, '..', 'gitaData.json');
  const verses = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

  console.log(`📖 Found ${verses.length} verses in gitaData.json`);

  // Clear old data so we can re-run safely
  await prisma.verse.deleteMany({});
  console.log('🗑️  Cleared old verses\n');

  // Insert verses one by one (simple and easy to understand)
  let count = 0;
  for (const v of verses) {
    await prisma.verse.create({
      data: {
        chapter: v.chapter,
        verse: v.verse,
        text: v.text,
        translation: v.translation,
        meaning: v.meaning,
      },
    });
    count++;
    // Show progress every 50 verses
    if (count % 50 === 0) {
      console.log(`   Inserted ${count}/${verses.length} verses...`);
    }
  }

  console.log(`\n✅ Done! Seeded ${count} verses into the database.`);
}

main()
  .catch((err) => {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
