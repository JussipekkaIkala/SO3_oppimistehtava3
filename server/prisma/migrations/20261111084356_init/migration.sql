-- CreateTable
CREATE TABLE "Competition" (
    "competition_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "competition_name" TEXT NOT NULL,
    "start_time" DATETIME NOT NULL,
    "number_of_rounds" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "Participant" (
    "participant_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "participant_name" TEXT NOT NULL,
    "competition_id" INTEGER NOT NULL,
    CONSTRAINT "Participant_competition_id_fkey" FOREIGN KEY ("competition_id") REFERENCES "Competition" ("competition_id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "RoundResult" (
    "round_number" INTEGER NOT NULL,
    "round_points" INTEGER NOT NULL,
    "participant_id" INTEGER NOT NULL,

    PRIMARY KEY ("participant_id", "round_number"),
    CONSTRAINT "RoundResult_participant_id_fkey" FOREIGN KEY ("participant_id") REFERENCES "Participant" ("participant_id") ON DELETE RESTRICT ON UPDATE CASCADE
);
