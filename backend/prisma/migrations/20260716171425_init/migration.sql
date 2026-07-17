-- CreateTable
CREATE TABLE "Verse" (
    "id" SERIAL NOT NULL,
    "chapter" INTEGER NOT NULL,
    "verse" INTEGER NOT NULL,
    "text" TEXT NOT NULL,
    "translation" TEXT NOT NULL,
    "meaning" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Verse_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Verse_chapter_idx" ON "Verse"("chapter");

-- CreateIndex
CREATE UNIQUE INDEX "Verse_chapter_verse_key" ON "Verse"("chapter", "verse");
