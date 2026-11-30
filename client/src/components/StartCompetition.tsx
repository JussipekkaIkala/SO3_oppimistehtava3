import { useRef, useState } from "react";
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

//MAIN FUNCTION
const StartCompetition = () => {
  const { startCompetition: createCompetition } = useCompetition();
  const nameRef = useRef<HTMLInputElement>(null); // Holds reference to the competition name input.

  //USESTATES
  const [startDialog, setStartDialog] = useState<boolean>(false); //handles the opening dialog, which is used when adding information about a new game
  const [playerNumber, setPlayerNumber] = React.useState<number>(1); // Handles the dropdown menu, which is used when setting the bynber of players
  const [roundNumber, setRoundNumber] = React.useState<number>(0); // Handles the dropdown menu, which is used to set the number of rounds.
  const [playerNames, setPlayerNames] = React.useState<string[]>([""]); // String array, which is used when storing the player names.

  const hasAtLeastTwoNames =
    playerNames.filter((name) => name.trim() !== "").length >= 2;

  const hasRoundsSelected = roundNumber > 0;
  const isStartDisabled = !hasAtLeastTwoNames || !hasRoundsSelected;

  //START FUNCTION
  // Creates a new competition from the form data.
  // The request uses the current time, one round, and an empty participant list.
  const handleStart = async () => {
    const name = nameRef.current?.value.trim(); // Trims the competition name and stops if the name is empty.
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
  //DROPDOWN MENU FUNCTIONS

  const handlePlayerNumber = (event: SelectChangeEvent<number>) => {
    // Updates the selected player playerCount and keeps the player-name list in sync.
    // Existing names are preserved, new entries are empty, and excess names are removed.
    const playerCount = event.target.value;
    setPlayerNumber(playerCount);
    setPlayerNames((previousNames) =>
      Array.from(
        { length: playerCount },
        (_, index) => previousNames[index] ?? "",
      ),
    );
  };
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
              inputRef={nameRef}
            ></TextField>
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
              {playerNames.map((name, index) => (
                <TextField
                  key={index}
                  id={`player-${index}`}
                  label={`Player ${index + 1}`}
                  value={name}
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
        </DialogActions>
      </Dialog>
    </>
  );
};

export default StartCompetition;
