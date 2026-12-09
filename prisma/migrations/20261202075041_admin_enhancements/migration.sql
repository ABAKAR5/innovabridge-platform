-- AlterTable
ALTER TABLE "AuditLog" ADD COLUMN     "details" TEXT;

-- AlterTable
ALTER TABLE "Event" ADD COLUMN     "endDate" TIMESTAMP(3),
ADD COLUMN     "experts" TEXT,
ADD COLUMN     "invitedProject" TEXT;

-- AlterTable
ALTER TABLE "Introduction" ADD COLUMN     "reason" TEXT,
ADD COLUMN     "rejectionReason" TEXT;

-- AlterTable
ALTER TABLE "KpiManual" ADD COLUMN     "proofNote" TEXT,
ADD COLUMN     "updatedBy" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true;

-- CreateIndex
CREATE INDEX "AuditLog_action_idx" ON "AuditLog"("action");
