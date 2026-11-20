import Heading from "./components/Heading";
import { Container, CssBaseline, Stack } from "@mui/material";
import StartCompetition from "./components/StartCompetition";
import { useCompetition } from "./context/CompetitionContext";

const App = () => {
  return (
    <>
      <CssBaseline />
      {/* CssBaseline applies MUI's baseline styles, helping unify browser default styles. */}
      <Container sx={{ m: 3 }}>
        {/*Container rajaa sisällön leveyden*/}
        <Stack spacing={2}></Stack>
        <Heading scale="large"> Assignment 3</Heading>
        <Heading scale="small">Placeholder Title</Heading>
        <StartCompetition />

        {/* Stack arranges components evenly vertically . */}
      </Container>
    </>
  );
};

export default App;
