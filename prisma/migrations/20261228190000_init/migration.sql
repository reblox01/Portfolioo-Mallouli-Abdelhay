-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "Project" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "taglineEn" TEXT NOT NULL,
    "taglineFr" TEXT NOT NULL DEFAULT '',
    "summaryEn" TEXT NOT NULL,
    "summaryFr" TEXT NOT NULL DEFAULT '',
    "roleEn" TEXT NOT NULL DEFAULT '',
    "roleFr" TEXT NOT NULL DEFAULT '',
    "year" TEXT NOT NULL DEFAULT '2026',
    "status" TEXT NOT NULL DEFAULT 'Live',
    "categories" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "stack" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "stackExtras" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "highlightsEn" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "highlightsFr" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "problemEn" TEXT,
    "problemFr" TEXT,
    "solutionEn" TEXT,
    "solutionFr" TEXT,
    "coverSrc" TEXT,
    "coverAltEn" TEXT NOT NULL DEFAULT '',
    "coverAltFr" TEXT NOT NULL DEFAULT '',
    "accent" TEXT NOT NULL DEFAULT '#00d4ff',
    "headlineEn" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "headlineFr" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "liveUrl" TEXT,
    "sourceUrl" TEXT,
    "displayUrl" TEXT,
    "team" TEXT,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Experience" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "company" TEXT NOT NULL,
    "employmentType" TEXT NOT NULL DEFAULT 'Leadership',
    "location" TEXT NOT NULL DEFAULT 'Casablanca, Morocco',
    "startDate" TIMESTAMP(3),
    "endDate" TIMESTAMP(3),
    "roleEn" TEXT NOT NULL,
    "roleFr" TEXT NOT NULL DEFAULT '',
    "periodEn" TEXT NOT NULL,
    "periodFr" TEXT NOT NULL DEFAULT '',
    "summaryEn" TEXT NOT NULL,
    "summaryFr" TEXT NOT NULL DEFAULT '',
    "achievementsEn" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "achievementsFr" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "headingsEn" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "headingsFr" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "published" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Experience_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Education" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "school" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "programmeEn" TEXT NOT NULL,
    "programmeFr" TEXT NOT NULL DEFAULT '',
    "periodEn" TEXT NOT NULL,
    "periodFr" TEXT NOT NULL DEFAULT '',
    "detailEn" TEXT NOT NULL,
    "detailFr" TEXT NOT NULL DEFAULT '',
    "detailsEn" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "detailsFr" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "tech" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "published" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Education_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Certification" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "issuer" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "href" TEXT,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Certification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Techstack" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "group" TEXT NOT NULL DEFAULT 'practice',
    "published" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Techstack_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Contact" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "github" TEXT NOT NULL,
    "linkedin" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "resumeHref" TEXT NOT NULL DEFAULT '/resume/Sohail-Koutari-CV.pdf',
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Contact_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ContactMessage" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "read" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ContactMessage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Admin" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "roleEn" TEXT NOT NULL,
    "roleFr" TEXT NOT NULL DEFAULT '',
    "bioEn" TEXT NOT NULL,
    "bioFr" TEXT NOT NULL DEFAULT '',
    "aboutParagraphsEn" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "aboutParagraphsFr" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "location" TEXT NOT NULL,
    "avatarUrl" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Admin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SiteSettings" (
    "id" TEXT NOT NULL,
    "siteName" TEXT NOT NULL,
    "siteUrl" TEXT NOT NULL,
    "availabilityEn" TEXT NOT NULL DEFAULT '',
    "availabilityFr" TEXT NOT NULL DEFAULT '',
    "heroIntroEn" TEXT NOT NULL DEFAULT \'\',
    "heroIntroFr" TEXT NOT NULL DEFAULT \'\',
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SiteSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PageSEO" (
    "id" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "titleEn" TEXT NOT NULL,
    "titleFr" TEXT NOT NULL DEFAULT '',
    "descriptionEn" TEXT NOT NULL,
    "descriptionFr" TEXT NOT NULL DEFAULT '',
    "published" BOOLEAN NOT NULL DEFAULT true,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PageSEO_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Visitor" (
    "id" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "locale" TEXT NOT NULL DEFAULT 'en',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Visitor_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Project_slug_key" ON "Project"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Experience_key_key" ON "Experience"("key");

-- CreateIndex
CREATE UNIQUE INDEX "Education_key_key" ON "Education"("key");

-- CreateIndex
CREATE UNIQUE INDEX "Techstack_key_key" ON "Techstack"("key");

-- CreateIndex
CREATE UNIQUE INDEX "PageSEO_path_key" ON "PageSEO"("path");

-- CreateIndex
CREATE INDEX "Visitor_createdAt_idx" ON "Visitor"("createdAt");
