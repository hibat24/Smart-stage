-- CreateTable
CREATE TABLE `stages` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `titre` VARCHAR(150) NOT NULL,
    `entreprise` VARCHAR(100) NOT NULL,
    `ville` VARCHAR(100) NOT NULL,
    `domaine` VARCHAR(100) NOT NULL,
    `duree` VARCHAR(50) NOT NULL,
    `description` TEXT NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
