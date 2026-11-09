import { Container, CssBaseline, Stack } from "@mui/material";

const App = () => {
  return (
    <>
      <CssBaseline />
      {/* CssBaseline applies MUI's baseline styles, helping normalize browser default styles. */}
      <Container sx={{ m: 3 }}>
        {/*Container rajaa sisällön leveyden*/}
        <Stack spacing={2}></Stack>

        {/* Stack arranges components vertically with even spacing between them. */}
      </Container>
    </>
  );
};

export default App;
