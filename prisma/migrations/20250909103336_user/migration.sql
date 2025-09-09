/*
  Warnings:

  - Added the required column `idAuteur` to the `Tache` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Tache` ADD COLUMN `idAuteur` INTEGER NOT NULL;

-- CreateTable
CREATE TABLE `User` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `login` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `User_login_key`(`login`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Tache` ADD CONSTRAINT `Tache_idAuteur_fkey` FOREIGN KEY (`idAuteur`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
