import Heading from "./components/Heading";
import { Container, CssBaseline, Stack } from "@mui/material";
import StartCompetition from "./components/StartCompetition";
import { useCompetition } from "./context/CompetitionContext";
import Rounds from "./components/RoundScores";

const App = () => {
  const { activeCompetition } = useCompetition();
  return (
    <>
      <CssBaseline />
      {/* CssBaseline applies MUI's baseline styles, helping unify browser default styles. */}
      <Container sx={{ m: 3 }}>
        {/*Container rajaa sisällön leveyden*/}
        <Stack spacing={2}></Stack>
        <Heading scale="large"> Assignment 3</Heading>
        <Heading scale="small">Placeholder Title</Heading>
        {/*Verifies whether there's an ongoing competition. */}
        {activeCompetition === null ? <StartCompetition /> : <Rounds />}
      </Container>
    </>
  );
};

export default App;
