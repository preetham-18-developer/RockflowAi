-- CreateTable
CREATE TABLE "PredefinedModule" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "ModuleContent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "moduleId" TEXT NOT NULL,
    "roleType" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ModuleContent_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "PredefinedModule" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "PredefinedModule_code_key" ON "PredefinedModule"("code");

-- CreateIndex
CREATE INDEX "ModuleContent_moduleId_idx" ON "ModuleContent"("moduleId");

-- CreateIndex
CREATE UNIQUE INDEX "ModuleContent_moduleId_roleType_key" ON "ModuleContent"("moduleId", "roleType");
