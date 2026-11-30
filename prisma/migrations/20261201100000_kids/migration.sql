-- CreateEnum
CREATE TYPE "StepAnchor" AS ENUM ('DUE', 'BIRTH', 'NONE');

-- CreateEnum
CREATE TYPE "StepStatus" AS ENUM ('OPEN', 'DONE', 'SKIPPED');

-- CreateEnum
CREATE TYPE "StepAssignee" AS ENUM ('PREGNANT', 'PARTNER', 'BOTH');

-- AlterTable
ALTER TABLE "households" ADD COLUMN     "hospitalBagListId" TEXT;

-- CreateTable
CREATE TABLE "children" (
    "id" TEXT NOT NULL,
    "householdId" TEXT NOT NULL,
    "name" TEXT,
    "dueDate" DATE NOT NULL,
    "birthDate" DATE,
    "pregnantId" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "children_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "child_steps" (
    "id" TEXT NOT NULL,
    "childId" TEXT NOT NULL,
    "seedKey" TEXT,
    "title" TEXT NOT NULL,
    "dutchTerm" TEXT,
    "note" TEXT,
    "sourceUrl" TEXT,
    "checkedOn" DATE,
    "anchor" "StepAnchor" NOT NULL,
    "offsetDays" INTEGER,
    "assignee" "StepAssignee" NOT NULL DEFAULT 'BOTH',
    "aboutParents" BOOLEAN NOT NULL DEFAULT false,
    "carriesOver" BOOLEAN NOT NULL DEFAULT false,
    "carryOverDays" INTEGER,
    "status" "StepStatus" NOT NULL DEFAULT 'OPEN',
    "closedDeadline" DATE,
    "closedAt" TIMESTAMP(3),
    "position" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "child_steps_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "appointments" (
    "id" TEXT NOT NULL,
    "childId" TEXT NOT NULL,
    "startsAt" TIMESTAMP(3) NOT NULL,
    "title" TEXT NOT NULL,
    "place" TEXT,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "appointments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "child_vault_entries" (
    "childId" TEXT NOT NULL,
    "vaultEntryId" TEXT NOT NULL,

    CONSTRAINT "child_vault_entries_pkey" PRIMARY KEY ("childId","vaultEntryId")
);

-- CreateTable
CREATE TABLE "child_step_vault_entries" (
    "stepId" TEXT NOT NULL,
    "vaultEntryId" TEXT NOT NULL,

    CONSTRAINT "child_step_vault_entries_pkey" PRIMARY KEY ("stepId","vaultEntryId")
);

-- CreateIndex
CREATE INDEX "children_householdId_idx" ON "children"("householdId");

-- CreateIndex
CREATE INDEX "child_steps_childId_status_idx" ON "child_steps"("childId", "status");

-- CreateIndex
CREATE INDEX "appointments_childId_startsAt_idx" ON "appointments"("childId", "startsAt");

-- CreateIndex
CREATE INDEX "child_vault_entries_vaultEntryId_idx" ON "child_vault_entries"("vaultEntryId");

-- CreateIndex
CREATE INDEX "child_step_vault_entries_vaultEntryId_idx" ON "child_step_vault_entries"("vaultEntryId");

-- CreateIndex
CREATE UNIQUE INDEX "households_hospitalBagListId_key" ON "households"("hospitalBagListId");

-- AddForeignKey
ALTER TABLE "households" ADD CONSTRAINT "households_hospitalBagListId_fkey" FOREIGN KEY ("hospitalBagListId") REFERENCES "shopping_lists"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "children" ADD CONSTRAINT "children_householdId_fkey" FOREIGN KEY ("householdId") REFERENCES "households"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "children" ADD CONSTRAINT "children_pregnantId_fkey" FOREIGN KEY ("pregnantId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "child_steps" ADD CONSTRAINT "child_steps_childId_fkey" FOREIGN KEY ("childId") REFERENCES "children"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_childId_fkey" FOREIGN KEY ("childId") REFERENCES "children"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "child_vault_entries" ADD CONSTRAINT "child_vault_entries_childId_fkey" FOREIGN KEY ("childId") REFERENCES "children"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "child_vault_entries" ADD CONSTRAINT "child_vault_entries_vaultEntryId_fkey" FOREIGN KEY ("vaultEntryId") REFERENCES "vault_entries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "child_step_vault_entries" ADD CONSTRAINT "child_step_vault_entries_stepId_fkey" FOREIGN KEY ("stepId") REFERENCES "child_steps"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "child_step_vault_entries" ADD CONSTRAINT "child_step_vault_entries_vaultEntryId_fkey" FOREIGN KEY ("vaultEntryId") REFERENCES "vault_entries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

