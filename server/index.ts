import express from "express";

const app = express();

const port : number = Number(process.env.PORT) || 3000;

app.use(express.json());

app.listen(port, (): void => {
    console.log(`Server opened to http://localhost:${port}`);
})