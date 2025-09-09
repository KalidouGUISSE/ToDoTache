/*
  Warnings:

  - You are about to drop the column `libelle` on the `Tache` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[titre]` on the table `Tache` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `titre` to the `Tache` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `Tache_libelle_key` ON `Tache`;

-- AlterTable
ALTER TABLE `Tache` DROP COLUMN `libelle`,
    ADD COLUMN `titre` VARCHAR(191) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Tache_titre_key` ON `Tache`(`titre`);
