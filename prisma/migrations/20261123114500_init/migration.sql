-- CreateTable
CREATE TABLE `users` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `passwordHash` VARCHAR(255) NOT NULL,
    `role` ENUM('USER', 'ADMIN') NOT NULL DEFAULT 'USER',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `users_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `planets` (
    `id` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(100) NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `type` VARCHAR(60) NOT NULL,
    `description` TEXT NOT NULL,
    `diameter` DOUBLE NOT NULL,
    `distanceFromSun` DOUBLE NOT NULL,
    `gravity` DOUBLE NOT NULL,
    `temperature` DOUBLE NOT NULL,
    `orbitalPeriod` DOUBLE NOT NULL,
    `rotationPeriod` DOUBLE NOT NULL,
    `moonCount` INTEGER NOT NULL DEFAULT 0,
    `imagePath` VARCHAR(255) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `planets_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `galaxies` (
    `id` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(100) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `type` VARCHAR(80) NOT NULL,
    `description` TEXT NOT NULL,
    `distanceLightYears` DOUBLE NULL,
    `constellation` VARCHAR(100) NOT NULL,
    `estimatedStars` VARCHAR(100) NOT NULL,
    `imagePath` VARCHAR(255) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `galaxies_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `space_missions` (
    `id` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(100) NOT NULL,
    `name` VARCHAR(150) NOT NULL,
    `agency` VARCHAR(150) NOT NULL,
    `missionType` VARCHAR(120) NOT NULL,
    `status` VARCHAR(50) NOT NULL,
    `launchDate` VARCHAR(100) NOT NULL,
    `endDate` VARCHAR(100) NULL,
    `destination` VARCHAR(150) NOT NULL,
    `description` TEXT NOT NULL,
    `launchVehicle` VARCHAR(150) NOT NULL,
    `spacecraft` VARCHAR(150) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `space_missions_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `astronauts` (
    `id` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(100) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `nationality` VARCHAR(100) NOT NULL,
    `agency` VARCHAR(150) NOT NULL,
    `birthDate` VARCHAR(100) NOT NULL,
    `deathDate` VARCHAR(100) NULL,
    `biography` TEXT NOT NULL,
    `role` VARCHAR(150) NOT NULL,
    `portraitPath` VARCHAR(255) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `astronauts_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `astronaut_missions` (
    `id` VARCHAR(191) NOT NULL,
    `astronautId` VARCHAR(191) NOT NULL,
    `missionId` VARCHAR(191) NOT NULL,
    `assignmentRole` VARCHAR(150) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `astronaut_missions_missionId_idx`(`missionId`),
    INDEX `astronaut_missions_astronautId_idx`(`astronautId`),
    UNIQUE INDEX `astronaut_missions_astronautId_missionId_key`(`astronautId`, `missionId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `favorites` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `planetId` VARCHAR(191) NULL,
    `galaxyId` VARCHAR(191) NULL,
    `missionId` VARCHAR(191) NULL,
    `astronautId` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `favorites_userId_idx`(`userId`),
    INDEX `favorites_planetId_idx`(`planetId`),
    INDEX `favorites_galaxyId_idx`(`galaxyId`),
    INDEX `favorites_missionId_idx`(`missionId`),
    INDEX `favorites_astronautId_idx`(`astronautId`),
    UNIQUE INDEX `favorites_userId_planetId_key`(`userId`, `planetId`),
    UNIQUE INDEX `favorites_userId_galaxyId_key`(`userId`, `galaxyId`),
    UNIQUE INDEX `favorites_userId_missionId_key`(`userId`, `missionId`),
    UNIQUE INDEX `favorites_userId_astronautId_key`(`userId`, `astronautId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `astronaut_missions` ADD CONSTRAINT `astronaut_missions_astronautId_fkey` FOREIGN KEY (`astronautId`) REFERENCES `astronauts`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `astronaut_missions` ADD CONSTRAINT `astronaut_missions_missionId_fkey` FOREIGN KEY (`missionId`) REFERENCES `space_missions`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `favorites` ADD CONSTRAINT `favorites_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `favorites` ADD CONSTRAINT `favorites_planetId_fkey` FOREIGN KEY (`planetId`) REFERENCES `planets`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `favorites` ADD CONSTRAINT `favorites_galaxyId_fkey` FOREIGN KEY (`galaxyId`) REFERENCES `galaxies`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `favorites` ADD CONSTRAINT `favorites_missionId_fkey` FOREIGN KEY (`missionId`) REFERENCES `space_missions`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `favorites` ADD CONSTRAINT `favorites_astronautId_fkey` FOREIGN KEY (`astronautId`) REFERENCES `astronauts`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
