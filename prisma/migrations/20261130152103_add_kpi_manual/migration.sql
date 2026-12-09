-- CreateTable
CREATE TABLE "KpiManual" (
    "id" TEXT NOT NULL,
    "partnerships" INTEGER NOT NULL DEFAULT 0,
    "fundedProjects" INTEGER NOT NULL DEFAULT 0,
    "jobsCreated" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "KpiManual_pkey" PRIMARY KEY ("id")
);
