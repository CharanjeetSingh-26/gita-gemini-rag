# 🕉️ Bhagavad Gita AI Guide (Gemini + PostgreSQL)

A RAG-based web app. You ask a question → it finds the most relevant Gita verses from PostgreSQL → sends them to Google Gemini → returns a grounded, verse-cited answer.

**Stack:** React · Node.js · Express · PostgreSQL · Prisma · Google Gemini

---

## 📂 Folder Structure

```
gita-gemini/
├── backend/
│   ├── gitaData.json            ← All 701 Gita verses
│   ├── package.json
│   ├── .env.example             ← Copy to .env and fill in
│   ├── prisma/
│   │   └── schema.prisma        ← Database schema
│   └── src/
│       ├── index.js             ← Express server
│       ├── seed.js              ← Loads verses into DB
│       ├── routes/api.js        ← Route definitions
│       ├── controllers/queryController.js
│       └── services/
│           ├── verseService.js  ← PostgreSQL keyword search
│           └── geminiService.js ← Gemini API call
│
└── frontend/
    ├── package.json
    ├── public/index.html
    └── src/
        ├── index.js             ← React entry point
        ├── index.css            ← Global styles
        ├── App.jsx              ← Main component
        ├── utils/api.js         ← Axios helper
        └── components/
            ├── SearchBar.jsx    ← Question input + sample chips
            ├── AnswerCard.jsx   ← Gemini answer display
            ├── VerseCard.jsx    ← Individual verse card
            └── LoadingSpinner.jsx
```

---

## ✅ What You Need Before Starting

| Tool | Version | Where to get it |
|------|---------|----------------|
| Node.js | v18+ | nodejs.org |
| PostgreSQL | v14+ | postgresql.org |
| Google Gemini API Key | Free | aistudio.google.com/app/apikey |

---

## 🚀 Setup — Step by Step

### Step 1 — Create the PostgreSQL database

```bash
psql -U postgres
```
```sql
CREATE DATABASE gita_db;
\q
```

---

### Step 2 — Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and fill in:
```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/gita_db"
GEMINI_API_KEY="your-gemini-key-here"
PORT=5000
```

**Get your free Gemini API key:** https://aistudio.google.com/app/apikey

---

### Step 3 — Run database migration

```bash
npx prisma generate
npx prisma migrate dev --name init
```

You should see: ✅ *Your database is now in sync with your schema.*

---

### Step 4 — Seed the database (all 701 verses)

```bash
npm run db:seed
```

Expected output:
```
🌱 Starting seed...
📖 Found 701 verses in gitaData.json
🗑️  Cleared old verses
   Inserted 50/701 verses...
   Inserted 100/701 verses...
   ...
✅ Done! Seeded 701 verses into the database.
```

---

### Step 5 — Start the backend

```bash
npm run dev
```

You'll see:
```
─────────────────────────────────────────────
🕉️  Bhagavad Gita AI Guide — Backend
─────────────────────────────────────────────
✅ Server running at http://localhost:5000
```

---

### Step 6 — Start the frontend (new terminal)

```bash
cd frontend
npm install
npm start
```

Browser opens at **http://localhost:3000** 🎉

---

## 🔄 How the RAG Flow Works

```
User types: "How do I deal with anger?"
         ↓
POST /api/query { query: "How do I deal with anger?" }
         ↓
Extract keywords → ["deal", "anger"]
         ↓
PostgreSQL: search translation + meaning fields (case-insensitive)
         ↓
Return top 10 matching verses
         ↓
Build Gemini prompt with all 10 verses as context
         ↓
Gemini responds: answer citing specific verses
         ↓
Return { answer, verses } → Frontend displays everything
```

---

## 🧪 Test the API

```bash
curl -X POST http://localhost:5000/api/query \
  -H "Content-Type: application/json" \
  -d '{"query": "How do I find inner peace?"}'
```

---

## 🛠️ Common Issues

| Problem | Fix |
|---------|-----|
| `Connection refused` on port 5000 | Start backend: `npm run dev` inside `/backend` |
| `DATABASE_URL` error | Check password in `.env` and that `gita_db` exists |
| `GEMINI_API_KEY` error | Get free key at aistudio.google.com/app/apikey |
| No verses found | Run `npm run db:seed` inside `/backend` |
| Frontend CORS error | Make sure backend is running on port 5000 |
| `prisma generate` fails | Run `npm install` first inside `/backend` |

---

## 📊 Re-seeding

Safe to run multiple times — it clears and re-inserts:
```bash
cd backend
npm run db:seed
```

## 🔍 Browse the database visually

```bash
cd backend
npm run db:studio
# Opens at http://localhost:5555
```
