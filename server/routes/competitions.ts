import express, {type Request, type Response} from 'express';
import {prisma} from '../lib/prisma.js'

const competitionRouter = express.Router();


//GET 

// Include participants because the client summary displays each competition's roster.
competitionRouter.get('/competitions', async(_req:Request, res:Response): Promise<void> => {
    res.status(200).json(await prisma.competition.findMany({
        include: {
            participants: true,
        },
    }));
});

competitionRouter.get('/participants', async(_req:Request, res:Response): Promise<void> => {
    res.status(200).json(await prisma.participant.findMany());
});

competitionRouter.get('/roundResults', async(_req:Request, res:Response): Promise<void> => {
    res.status(200).json(await prisma.roundResult.findMany());
});

/*ADDING AN EXPLANATION OF POST-ROUTE. WILL REMOVE THIS COMMENT UPON DOCUMENTING MY CODE IN README.md 
COMMENT IN FINNISH, DUE TO IT BEING THE PRIMARY DOCUMENTATION LANGUAGE FOR THIS PROJECT.

Käsittelijä käynnistyy, kun palvelin saa POST-pyynnön /competitions-polkuun. Pyyntödata tulee req.body-oliosta.
const numberOfRounds ottaa pyynnön rungosta number_of_rounds-arvon ja tarkistaa, että se on kokonaisluku välillä 1-10. 
Jos tarkistus epäonnistuu, palautetaan 400-virhe ja virheilmoitus.

const newCompetition = await prisma.competition.create()-funktio luo uuden kilpailun tietokantaan. 
Sen data-objektiin tallennetaan kilpailun nimi, aloitusaika, kierrosten määrä ja osallistujat.
Participants.create-metodi käy osallistujien listan läpi map-metodilla ja muodostaa jokaisesta osallistujasta uuden objektin.
Prisma liittää osallistujat luotavaan kilpailuun, joten niiden competition_id:tä ei tarvitse luoda erikseen. 

Osallistujat sisällytetäään tuloksen include-osioon, joka pyytää prisma Clientiä palauttamaan luodun kilpailun mukana myös sen osallistujat.
Lopuksi palvelin vähettää HTTP 201 -vastauksen ja luodun kilpailun JSON-muodossa. 
*/

//Posting a new competition to the database. 
competitionRouter.post('/competitions', async(req:Request
    , res:Response): Promise<void> => {
    const numberOfRounds = req.body.number_of_rounds; // Takes number of rounds from the request body
    // Reject invalid round counts before creating database records.
    if (typeof numberOfRounds !== "number" ||  !Number.isInteger(numberOfRounds) || numberOfRounds < 1 || numberOfRounds > 10) {
        res.status(400).json({ error: "Invalid number of rounds. Please enter a number between 1 and 10." });
        return;
    }
    const newCompetition = await prisma.competition.create({
        data: {
            competition_name: req.body.competition_name,
            start_time: new Date(req.body.start_time) , 
            number_of_rounds: req.body.number_of_rounds,
            participants: {
                create: req.body.participants.map(
                    (participant: {participant_name: string}) => ({
                        participant_name: participant.participant_name
                    })
                )
            }
           
        },
        include: {
                participants: true,
            }});
    res.status(201).json(newCompetition);
});

// Store one participant's score for the submitted round.
competitionRouter.post('/roundResults', async(req:Request, res:Response): Promise<void> => {
    const newRoundResult = await prisma.roundResult.create({
        data: {
            round_number: req.body.round_number,
            participant_id: req.body.participant_id,
            round_points: req.body.round_points,
        }

    })
    res.status(201).json(newRoundResult)
})



export default competitionRouter;