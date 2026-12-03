import Heading from "./components/Heading";
import {
  Container,
  CssBaseline,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
} from "@mui/material";
import StartCompetition from "./components/StartCompetition";
import { useCompetition, type Competition } from "./context/CompetitionContext";
import RoundScores from "./components/RoundScores";
import GamesList from "./components/GamesList";
import GameResults from "./components/GameResults";
import { useState } from "react";

const App = () => {
  const { activeCompetition, returnToHome } = useCompetition();
  const [showResults, setShowResults] = useState<boolean>(false);
  const [selectedCompetition, setSelectedCompetition] =
    useState<Competition | null>(null);

  return (
    <>
      <CssBaseline />
      {/* CssBaseline applies MUI's baseline styles, helping unify browser default styles. */}
      <Container>
        <Stack
          spacing={2}
          direction="column"
          sx={{
            alignItems: "center",
            justifyContent: "center",
            padding: 2,
            backgroundColor: "#f5f5f5",
            borderRadius: 2,
            boxShadow: 3,
          }}
        >
          <Heading scale="large"> Assignment 3</Heading>
          <Heading scale="small"> Darts competition</Heading>

          {/* Show the home screen, active round entry, or game results as appropriate. */}
          {activeCompetition === null ? (
            <>
              <StartCompetition />
              <GamesList onShowSummary={setSelectedCompetition} />
              <Dialog
                open={selectedCompetition !== null}
                onClose={() => setSelectedCompetition(null)}
                fullWidth
                maxWidth="sm"
              >
                {selectedCompetition !== null && (
                  <>
                    <DialogTitle>
                      {selectedCompetition.competition_name}
                    </DialogTitle>
                    <DialogContent dividers>
                      <GameResults
                        competition={selectedCompetition}
                        onBack={() => setSelectedCompetition(null)}
                      />
                    </DialogContent>
                  </>
                )}
              </Dialog>
            </>
          ) : showResults ? (
            <GameResults
              competition={activeCompetition}
              onBack={() => {
                {
                  setShowResults(false);
                  setSelectedCompetition(null);
                  returnToHome();
                }
              }}
            />
          ) : (
            <RoundScores onGameFinished={() => setShowResults(true)} />
          )}
        </Stack>
      </Container>
    </>
  );
};

export default App;
