import React from "react";
import { Button, TextField, Stack, Typography, Divider } from "@mui/material";

import {
  useCompetition,
  type RoundResult,
} from "../context/CompetitionContext";

interface RoundScoresPropr {
  onGameFinished: () => void;
}

const FollowRoundResult = ({ onGameFinished }: RoundScoresPropr) => {
  const {
    activeCompetition,
    roundResult,
    trackRoundResult: saveRoundResult,
  } = useCompetition();

  const [roundNumber, setRoundNumber] = React.useState<number>(1);
  // Keep the current round's input values separate from the saved results.
  const [scoresByParticipant, setScoresByParticipant] = React.useState<
    Record<number, string>
  >({});

  // Save one score for each participant in the current round.
  const handleRoundResults = async () => {
    if (!activeCompetition) {
      return null;
    }
    const roundResultInfos: RoundResult[] = activeCompetition.participants.map(
      (participant) => ({
        round_number: roundNumber,
        round_points: Number(scoresByParticipant[participant.participant_id]),
        participant_id: participant.participant_id,
      }),
    );
    await Promise.all(
      roundResultInfos.map((result) => saveRoundResult(result)),
    );
  };

  // Wait for all scores to save before advancing or finishing the game.
  const handleButtonClick = async () => {
    if (!activeCompetition) {
      return;
    }

    await handleRoundResults();
    if (roundNumber >= activeCompetition.number_of_rounds) {
      onGameFinished();
    } else {
      setScoresByParticipant({});
      setRoundNumber((currentRound) => currentRound + 1);
    }
  };

  return (
    <>
      <Stack direction="column" spacing={2}>
        <h2>{`Round ${roundNumber}/${activeCompetition?.number_of_rounds}`}</h2>

        <Stack spacing={2} direction="column">
          {activeCompetition?.participants.map((participant) => {
            // Calculate this participant's total from all saved rounds.
            const totalPoints = roundResult
              .filter(
                (result) =>
                  result.participant_id === participant.participant_id,
              )
              .reduce((total, result) => total + result.round_points, 0);

            return (
              <>
                <Stack
                  key={participant.participant_id}
                  spacing={5}
                  direction="row"
                  divider={
                    <Divider orientation="vertical" variant="middle" flexItem />
                  }
                  sx={{
                    justifyContent: "flex-start",
                    alignItems: "center",
                  }}
                >
                  <Stack
                    direction={"column"}
                    sx={{ alignItems: "flex-start", width: 220, flexShrink: 0 }}
                  >
                    <Typography>{participant.participant_name}</Typography>
                    <Typography>Total points: {totalPoints}</Typography>
                  </Stack>
                  <TextField
                    label={`${participant.participant_name} total / 5 throws`}
                    type="number"
                    value={
                      scoresByParticipant[participant.participant_id] ?? ""
                    }
                    onChange={(event) =>
                      setScoresByParticipant((previous) => ({
                        ...previous,
                        [participant.participant_id]: event.target.value,
                      }))
                    }
                  />
                </Stack>
              </>
            );
          })}
        </Stack>

        <Button
          variant="contained"
          size="large"
          sx={{ width: 200, padding: 1, margin: 5 }}
          onClick={handleButtonClick}
          disabled={
            activeCompetition?.participants.some(
              (participant) => !scoresByParticipant[participant.participant_id],
            ) ||
            activeCompetition?.participants.some(
              (participant) =>
                Number(scoresByParticipant[participant.participant_id]) > 50 ||
                Number(scoresByParticipant[participant.participant_id]) < 0,
            )
          }
        >
          {activeCompetition && roundNumber < activeCompetition.number_of_rounds
            ? `Move to round ${roundNumber + 1} / ${activeCompetition.number_of_rounds}`
            : "End game"}
        </Button>
      </Stack>
    </>
  );
};

export default FollowRoundResult;
