import express from "express";
import competitionRouter from "./routes/competitions.js";

const app = express();

const port : number = Number(process.env.PORT) || 3009;

// Parse JSON bodies before API requests reach the competition router.
app.use(express.json());
app.use("/api", competitionRouter);

// Start listening for incoming HTTP requests.
app.listen(port, (): void => {
    console.log(`Server opened to http://localhost:${port}`);
})