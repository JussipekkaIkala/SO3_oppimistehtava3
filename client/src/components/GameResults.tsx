import { Stack, Typography, Button } from "@mui/material";
import type { Competition } from "../context/CompetitionContext";
import { useCompetition } from "../context/CompetitionContext";

interface GameResultsProps {
  competition: Competition;
  onBack: () => void;
}

const GameResults = ({ competition, onBack }: GameResultsProps) => {
  const { roundResult } = useCompetition();

  // Sum each participant's saved round scores, then rank from highest to lowest.
  const results = competition.participants
    .map((participant) => ({
      participant,
      totalPoints: roundResult
        .filter(
          (result) => result.participant_id === participant.participant_id,
        )
        .reduce((sum, result) => sum + result.round_points, 0),
    }))
    .sort((a, b) => b.totalPoints - a.totalPoints);

  const participantIds = new Set(
    competition.participants.map((participant) => participant.participant_id),
  );
  const hasResults = roundResult.some((result) =>
    participantIds.has(result.participant_id),
  );

  const highestScore = results[0]?.totalPoints;
  // Include every participant who shares the highest score.
  const winners = hasResults
    ? results.filter((result) => result.totalPoints === highestScore)
    : [];

  return (
    <>
      <Stack>
        <>
          {winners.length === 1 ? (
            <Typography>
              {" "}
              Winner is {winners[0].participant.participant_name}
            </Typography>
          ) : winners.length > 1 ? (
            <Typography>
              Draw: Winners are:{" "}
              {winners
                .map(({ participant }) => participant.participant_name)
                .join(", ")}{" "}
            </Typography>
          ) : (
            <Typography>No Game data</Typography>
          )}

          {results.map(({ participant, totalPoints }, index) => (
            <Typography key={participant.participant_id}>
              {index + 1}. {participant.participant_name} — {totalPoints}{" "}
              points.
            </Typography>
          ))}
          <Button onClick={onBack}>Back</Button>
        </>
      </Stack>
    </>
  );
};

export default GameResults;
