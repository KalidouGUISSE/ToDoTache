/*
  Warnings:

  - You are about to drop the `Liste` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE `Liste`;

-- CreateTable
CREATE TABLE `Tache` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `libelle` VARCHAR(191) NOT NULL,
    `etat` ENUM('Archiver', 'EnCours') NOT NULL DEFAULT 'EnCours',
    `CreateDate` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `UpdateDate` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Tache_libelle_key`(`libelle`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
