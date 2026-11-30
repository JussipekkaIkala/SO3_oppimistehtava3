import React from "react";
import { Button, TextField, Stack, Typography, Divider } from "@mui/material";

import {
  useCompetition,
  type RoundResult,
} from "../context/CompetitionContext";

interface RoundScropesProp {
  onGameFinished: () => void;
}

const FollowRoundResult = ({ onGameFinished }: RoundScropesProp) => {
  const {
    activeCompetition,
    roundResult,
    trackRoundResult: saveRoundResult,
  } = useCompetition();

  const [roundNumber, setRoundNumber] = React.useState<number>(1);
  // Stores each participant's score input, keyed by participant ID.
  const [scoresByParticipant, setScoresByParticipant] = React.useState<
    Record<number, string>
  >({});

  //Function creates new round results for a single round
  // TÄSSÄ KÄYTETTY TEKOÄLYÄ. MUISTA RAPORTISSA!!!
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
  //Function tracks the round number and returns if there's no active competition, or once the round limit has been reached.
  const handleButtonClick = async () => {
    if (!activeCompetition) {
      return;
    }

    await handleRoundResults();

    if (roundNumber >= activeCompetition.number_of_rounds) {
      onGameFinished();
    } else {
      setRoundNumber((currentRound) => currentRound + 1);
    }
  };

  return (
    <>
      <Stack direction="column" spacing={2}>
        <h2>{`Round ${roundNumber}/${activeCompetition?.number_of_rounds}`}</h2>

        <Stack spacing={2} direction="column">
          {activeCompetition?.participants.map((participant) => {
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
                    label={participant.participant_name}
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
        >
          {activeCompetition && roundNumber < activeCompetition.number_of_rounds
            ? `Move to round ${roundNumber + 1}`
            : "End game"}
        </Button>
      </Stack>
    </>
  );
};

export default FollowRoundResult;
