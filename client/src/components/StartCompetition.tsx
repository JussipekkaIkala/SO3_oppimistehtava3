import { useState } from "react";
import React from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Stack,
  type SelectChangeEvent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

import {
  useCompetition,
  type NewCompetition,
} from "../context/CompetitionContext";

const StartCompetition = () => {
  const { startCompetition: createCompetition } = useCompetition();

  const [startDialog, setStartDialog] = useState(false);
  const [competitionName, setCompetitionName] = useState("");
  const [playerNumber, setPlayerNumber] = React.useState<number>(0);
  const [roundNumber, setRoundNumber] = React.useState<number>(0);
  const [playerNames, setPlayerNames] = React.useState<string[]>([""]);

  const hasAtLeastTwoPlayers = playerNames.length >= 2;
  const hasAllPlayerNames = playerNames.every((name) => name.trim() !== "");
  const hasRoundsSelected = roundNumber > 0;
  const isStartDisabled: boolean =
    !competitionName.trim() ||
    !hasAtLeastTwoPlayers ||
    !hasAllPlayerNames ||
    !hasRoundsSelected;

  // Validate the form and submit the new competition.
  const handleStart = async () => {
    const name = competitionName.trim();
    if (!name) return;

    const participants = playerNames.map((playerName) => ({
      participant_name: playerName.trim(),
    }));

    if (participants.some((player) => !player.participant_name)) return;

    const newCompetitionInfo: NewCompetition = {
      competition_name: name,
      start_time: new Date().toISOString(),
      number_of_rounds: roundNumber,
      participants,
    };

    await createCompetition(newCompetitionInfo);
    setStartDialog(false);
  };

  // Resize the name list while preserving names that already have been entered.
  const handlePlayerNumber = (event: SelectChangeEvent<number>) => {
    const playerCount = event.target.value;
    setPlayerNumber(playerCount);
    setPlayerNames((previousNames) =>
      Array.from(
        { length: playerCount },
        (_, index) => previousNames[index] ?? "",
      ),
    );
  };

  // Store the selected number of rounds.
  const handleRoundNumber = (event: SelectChangeEvent<number>) => {
    const roundCount = event.target.value;
    setRoundNumber(roundCount);
  };

  return (
    <>
      <Button variant="contained" onClick={() => setStartDialog(true)}>
        Start
      </Button>
      <Dialog open={startDialog} onClose={() => setStartDialog(false)}>
        <DialogTitle>New competition</DialogTitle>
        <DialogContent>
          <Stack spacing={2}>
            <TextField
              id="name"
              label="competition name"
              variant="filled"
              value={competitionName}
              onChange={(event) => setCompetitionName(event.target.value)}
            />
            <Stack spacing={2} direction="row">
              <FormControl fullWidth>
                <InputLabel id="how-many-players">Players</InputLabel>
                <Select
                  labelId="player"
                  id="player"
                  value={playerNumber}
                  label="player"
                  onChange={handlePlayerNumber}
                >
                  <MenuItem value={1}>1</MenuItem>
                  <MenuItem value={2}>2</MenuItem>
                  <MenuItem value={3}>3</MenuItem>
                  <MenuItem value={4}>4</MenuItem>
                  <MenuItem value={5}>5</MenuItem>
                  <MenuItem value={6}>6</MenuItem>
                  <MenuItem value={7}>7</MenuItem>
                  <MenuItem value={8}>8</MenuItem>
                  <MenuItem value={9}>9</MenuItem>
                  <MenuItem value={10}>10</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel id="how-many-rounds">Rounds</InputLabel>
                <Select
                  labelId="round"
                  id="round"
                  value={roundNumber}
                  label="round"
                  disabled={
                    !playerNumber ||
                    playerNumber < 1 ||
                    playerNumber > 10 ||
                    !playerNames.every((name) => name.trim() !== "")
                  }
                  onChange={handleRoundNumber}
                >
                  <MenuItem value={1}>1</MenuItem>
                  <MenuItem value={2}>2</MenuItem>
                  <MenuItem value={3}>3</MenuItem>
                  <MenuItem value={4}>4</MenuItem>
                  <MenuItem value={5}>5</MenuItem>
                  <MenuItem value={6}>6</MenuItem>
                  <MenuItem value={7}>7</MenuItem>
                  <MenuItem value={8}>8</MenuItem>
                  <MenuItem value={9}>9</MenuItem>
                  <MenuItem value={10}>10</MenuItem>
                </Select>
              </FormControl>
            </Stack>
            <Stack spacing={2}>
              {/* Each participant field stays in sync with the names used for validation. */}
              {playerNames.map((name, index) => (
                <TextField
                  key={index}
                  id={`player-${index}`}
                  label={`Player ${index + 1}`}
                  value={name}
                  // Unlock a field only after the previous participant has entered a name.
                  disabled={index > 0 && !playerNames[index - 1].trim()}
                  onChange={(event) => {
                    const updatedNames = [...playerNames];
                    updatedNames[index] = event.target.value;
                    setPlayerNames(updatedNames);
                  }}
                />
              ))}
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            disabled={isStartDisabled}
            onClick={handleStart}
          >
            Start
          </Button>
          <Button onClick={() => setStartDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default StartCompetition;
