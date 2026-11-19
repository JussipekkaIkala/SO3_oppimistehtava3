import express from "express";
import competitionRouter from "./routes/competitions.js";

const app = express();

const port : number = Number(process.env.PORT) || 3009;

app.use(express.json());
app.use("/api", competitionRouter);

app.listen(port, (): void => {
    console.log(`Server opened to http://localhost:${port}`);
})