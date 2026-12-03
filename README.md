# Oppimistehtävä 3 : Tikanheiton tulossovellus

> Tehtävänäsi on toteuttaa React-tekniikoin sovellus tikanheittokilpailun tulosten ylläpitoon ja kilpailun seurantaan. Voit vaihtoehtoisesti valita joko perinteisemmän selainpohjaisen React-dom -toteutuksen (Vite) tai React Native -toteutuksen. Käyttöliittymän toteutukseen voit käyttää vapaavalintaista komponenttikirjastoa. Ainoa ehto toteutukselle on, että sen sovellustasoinen tilanhallinta tulee perustua Reactin context -tekniikkaan.

## Omat huomioni

Toteutin koodin englannin kielellä, koska tavoitteenani on käyttää työtä myös taidonnäytteenä harjoittelupaikkaa hakiessa ja koin englannin kielisen toteutuksen olevan monikäyttöisempi tätä varten. Raportointi on kuitenkin toteutettu suomeksi, sillä kyseessä on suomen kielistä opintojaksoa varten tehty toteutus.

Tekoälyä on tehtävässä käytetty käsitteiden selventämiseen ja vinkkien hakemiseen. Pääosin käytin sanallisia ohjeita, esimerkiksi seuraavan kaltaisilla prompteilla: _"Olet sovellusohjelmoinnin AMK-tason kurssiopettaja. Tehtävänäsi on antaa opiskelijalle vihjeitä sanallisesti. Älä vastaa koodilla, äläkä tee muutoksia koodiini editorissa. Anna neuvoja (ratkaistava ongelman) toteutukseen._ Koodi on siis suurimmalta osin itseni kirjoittamaa, mutta joissain tapauksissa olen joutunut hyödyntämään tekoälyn tuottaamaa koodia. Ilmoitan näistä jokaisen ratkaistavan vaatimuksen jälkeisissä huomioissa. Lisäksi pyysin työn loppupuolella tekoälyä tekemään selventäviä kommentteja koodini yhteyteen raportoinnin helpottamaksi.

Raportista tuli varsin pitkä, sillä tehtävä on laaja ja olen pyrkinyt selittämään jokaisen toiminnallisen vaatimuksen mahdollisimman tarkasti. Toteutuksessani vastasin tehtävän asettamiin perusvaatimuksiin, sillä aika ei riittänyt vapaaehtoisten vaatimusten toteuttamiseen.

## Sisällysluettelo

- [Perusvaatimukset](#perusvaatimukset)
- [Vaatimusten ratkaisut](#vaatimusten-ratkaisut)
  - [Vaatimus 1 – Kilpailujen aikajärjestys ja tietojen näyttäminen](#vaatimus-1)
    - [Kilpailujen asettaminen aikajärjestykseen](#kilpailujen-asettaminen-aikajärjestykseen)
    - [Kilpailutietojen näyttäminen](#kilpailutietojen-näyttäminen)
  - [Vaatimus 2 – Uuden kilpailun lisääminen](#vaatimus-2)
    - [POST-reitti ja uuden kilpailun lisääminen tietokantaan](#post-reitti-ja-uuden-kilpailun-lisääminen-tietokantaan)
    - [Uuden kilpailun aloituslomake](#uuden-kilpailun-aloituslomake)
  - [Vaatimus 3 – Kierroskohtainen tulosseuranta](#vaatimus-3)
  - [Vaatimus 4 – Kierrosten vaihtaminen ja pelin päättäminen](#vaatimus-4)
  - [Vaatimus 5 – Lopputulosten näyttäminen](#vaatimus-5)
  - [Vaatimus 6 – Paluu etusivulle](#vaatimus-6)

# Perusvaatimukset

1. Sovelluksen aloitusnäkymässä on listaus kaikista sovelluksella tallennetuista kilpailuista aikajärjestyksessä (uusin ensin). Kunkin kilpailun nimi voi olla ohjelmallisesti koostettu kilpailun aloituksessa, esim. "Mökkitikka 12.7.2026 klo 15:00". Käyttäjän ei tarvitse tätä syöttää, mutta se on sallittua.
2. Uuden kilpailun lisääminen alkaa kilpailijoiden ja kierrosmäärän syöttämisellä uudessa näkymässä.

- Kilpailijoiden nimet syötetään yksi kerrallaan, kunnes kilpailijalista on valmis.
- Kilpailijoiden jälkeen syötetään pelattavien kierrosten määrä (1-10), joka kysytään vapaavalinnaisella komponentilla.
- Valmis kilpailijalista ja kierrosmäärä vahvistetaan "Aloita kilpailu" -painikkeella. Listassa täytyy olla vähintään kaksi nimeä ja valittu kierrosmäärä ennen kuin painike aktivoituu.

3. Kierroskohtaisessa näkymässä otsikkona on kyseisen kierroksen numero/kokonaiskierrokset esim. "Kierros 1/5". Otsikon alla on kilpailjat listattuna allekain, syöttökentät kilpailijoiden tällä kierroksella saamien pisteiden määrälle ja tähän asti kerättyjen pisteiden kokonaismäärä kilpailijakohtaisesti. Tikanheittokilpailun muotona on suomalainen "mökkitikka", jossa jokaisella kierroksella heitetään 5 tikkaa ja pisteitä voi tulla 0-50. Vain kierroksen yhteistulos kirjataan, ei yksittäisiä heittoja.
4. Tulosten syöttäminen vahvistetaan painikkeella "Siirry kierrokseen x/y", jossa luvut tulevat pelin mukaan. Viimeisellä kierroksella painikkeessa lukee "Näytä lopputulokset"
5. Lopputulosnäkymässä osallistujalista on järjestetty pisteiden mukaan voittajasta alkaen. Kilpailun voittaja(t) nimetään erikseen listan yllä esim. "Kilpailun voitti Mikko!". Ota huomioon tasapelin mahdollisuus.
6. Lopputulosnäkymästä voidaan palata sovelluksen etusivulle ja pelattu kilpailu tulee näkyviin listaukseen. Kilpailun nimeä painamalla saa näkyviin koosteen kilpailusta.

---

## Vaatimus 1.

### Kilpailujen asettaminen aikajärjestykseen

Sovelluksen aloitusnäkymä on luotu komponentissa **GamesList.tsx**

Kilpailujen asettaminen aikajärjestykseen tehdään funktiolla. **sortGamesByDate**,

```TypeScript
  const sortGamesByDate = (): Competition[] =>
    [...competition].sort(
      (a, b) =>
        new Date(b.start_time).getTime() - new Date(a.start_time).getTime(),
    );
```

Funktio luo spread-operaattorilla (...) uuden taulukon, joka asetetaan järjestykseen sort()-metodilla. Koska **start_time** on rajapinnassa määritelty merkkijonoksi, käytetään parametrien **a** ja **b** yhteydessä **new Date** operaatiota, jolloin merkkijonojen arvo saadaan muutettua päivämääräksi. **.getTime()** muuttaa päivämäärän millisekunneiksi, jolloin niiden arvoja voidaan vertailla. Vertailufunktiossa käytetään parametrien **b** ja **a** erotusta, jolloin uusin aloitusaika tulee ensimmäiseksi.

Järjestelty taulukko noudattaa **CompetitionContext.tsx** komponentissa määriteltyä **Competition**-rajapintaa.

```TypeScript

export interface Competition {
  competition_id: number;
  competition_name: string;
  start_time: string;
  number_of_rounds: number;
  participants: Participant[];
}
```

### Kilpailutietojen näyttäminen

Koska kilpailuja voi tallentua tietokantaan hyvin paljon, käytin listan muotoilussa **Accordion**-komponenttia, jolloin käyttäjä saa koko listan näkyviin erillistä otsikkotekstiä klikkaamalla, eikä käyttöliittymän etusivusta tule liian sekava.

```JSX
 <>
        <Accordion
          expanded={expanded === "panel1"}
          onChange={handleChange("panel1")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1bh-content"
            id="panel1bh-header"
          >
            {" "}
            Show competitions
          </AccordionSummary>
          <AccordionDetails>
    </>
```

Samasta syystä järjestin listaelementit **Grid**-avulla

```JSX
<>
{sortGamesByDate().map((game: Competition) => (
    <Grid
        key={game.competition_id}
        component="li"
        size={{ xs: 12, sm: 6, md: 4 }}
    >
        <ListItemText
        primary={game.competition_name}
        secondary={new Intl.DateTimeFormat("fi-FI", {
            dateStyle: "short",
            timeStyle: "short",
        }).format(new Date(game.start_time))}
        onClick={() => onShowSummary(game)}
        sx={{ cursor: "pointer" }}
        />
        {/* Let the parent choose which competition summary to display. */}
    </Grid>
</>
```

Listaelementit muotoillaan uudeksti taulukoksi käymällä **sortGamesByDate** funktion luoma taulukko map-metodilla. Tällöin saatu uusi taulukko noudattaa Competition rajapintaa.

- **size={{ xs: 12, sm: 6, md: 4 }}** Määrittelee taulukon sarakkeen leveyden siten, että isommilla näytöillä sarakkeen leveydeksi tulee kolmasosa rivistä, keskisuurilla näytöillä puolet rivistä ja pienemmillä näytöillä koko rivin leveys. Täten kilpailulista on siistimpi ja helpommin tarkasteltavissa.
- **key={game.competition_id}** Hakee kyseessä olevan kilpailun id-numeron ja asettaa sen listan avaimeksi.
- **primary={game.competition_name}** Hakee kilpailun nimen ja asettaa sen listan päätekstiksi.
- **secondary={new Intl.DateTimeFormat("fi-FI)"** muotoilee kilpailun aloitusajan suomalaisessa päivämäärä- ja kellonaikamuodossa päätekstin alapuolelle.
- **dateStyle** ja **timeStyle** on molemmat asetettu muotoon "short", jolloin ne näkyvät lyhyessä muodossa.
- **onClick={() => onShowSummary(game)}** kutsuu **onShowSummary**-funktiota, jonka avulla käyttäjä saa näkyviin haluamansa pelin tiedot kilpailua klikkaamalla. Esittelen funktion tarkemman toiminnan raporttini myöhemmässä vaiheessa.

  ![Käyttöliittymän etusivun kilpailulista](image.png)

> **HUOMIO** Taulukon sarakkeiden asettelun ja päivämäärien esittämisessä on käytetty apuna tekoälyn tuottamaa koodia, koska en itse ymmärtänyt täysin, miten ne tulisi toteuttaa. Responsiivisen suunnittelun käyttö ei tehtävän näkökulmasta olisi ollut tarpeellinen, mutta päätin sisällyttää sen mukaan harjoituksen vuoksi.

## Vaatimus 2.

### Post-reitti ja uuden kilpailun lisääminen tietokantaan.

Kilpailun lisäämistä varten loin aluksi Post-reitin.

```TypeScript
//.routes/competitions.ts
competitionRouter.post('/competitions', async(req:Request
    , res:Response): Promise<void> => {
    const numberOfRounds = req.body.number_of_rounds; // Takes number of rounds from the request body
    // Reject invalid round counts before creating database records.
    if (typeof numberOfRounds !== "number" ||  !Number.isInteger(numberOfRounds) || numberOfRounds < 1 || numberOfRounds > 10) {
        res.status(400).json({ error: "Invalid number of rounds. Please enter a number between 1 and 10." });
        return;
    }
```

Pyyntö käsitellään asynkronisesti reittiin **'/competitions'**. Kierrosmäärä haetaan käyttäjän pyynnöstä ja tallennetaan muuttujaan **numberOfRounds**. Syöte validoidaan ehtorakenteessa, jossa **typeof numberOfRounds !== "number"** tarkistaa, ettei arvo ole muuta tyyppiä kuin numero. **!Number.isInteger(numberOfRounds)** varmistaa, ettei kyseessä ole desimaaliluku ja **numberOfRounds < 1 || numberOfRounds > 10) {** tarkistaa, että kierrosten määrä on vähintään 1 ja enintään 10. Mikäli jokin ehdoista toteutuu, **res.status(400).json** lähettäää virhevastauksen JSON-muodossa ja **return** keskeyttää suorituksen.

Uusi kilpailu lisätään tietokantaan **newCompetition**- muuttujassa.

```TypeScript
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
```

Tallennettavat kilpailutiedottiedot määritellään **data**- lohkossa, johon lisätään kilpailun nimi, aloitusaika päivämääräoliona, käyttäjän syöttämä kierrosmäärä sekä osallistujat.
Osallistujia syöttäessä käyttäjän antamasta osallistujalistasta luodaan map-metodilla uusi taulukko, jolloin jokaisesta osalistujasta muodostetaan olio, joka tallennetaan tietokantaan create-operaation yhteydessä. **include: {participants: true,}});** Määrittelee, että uuden kilpailun lisäksi palautetaan myös siihen liittyvät osallistujat. Lopuksi vastauksena lähetetään onnistumisesta kertova HTTP 201- tilakoodi sekä luodun kilpailun tiedot JSON-muodossa.

Uuden kilpailun tiedot lähetetään palvelimelle kontekstitiedostoon luodulla asynkronisella **startCompetition**-funktiolla.

```TypeScript
//Post-pyynnön lähettäminen palvelimelle
 const startCompetition = async (
    competition: NewCompetition,
  ): Promise<void> => {
    const reply = await fetch("/api/competitions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(competition),
    });
    if (!reply.ok) {
      throw new Error(
        `Saving competition failed ${reply.status}, ${reply.statusText}`,
      );
    }
    const newCompetition: Competition = await reply.json();

    setCompetition((prev) => [...prev, newCompetition]);
    setActiveCompetition(newCompetition);
  };

```

Funktio noudattaa kontekstitiedostossa määriteltyä NewCompetition-rajapintaa, jolloin sen tulee vastaanottaa kilpailun nimi, aloitusaika, kierrosmäärä sekä osallistujataulukko.

```TypeScript
// NewCompetition-rajapinta
export interface NewCompetition {
  competition_name: string;
  start_time: string;
  number_of_rounds: number;
  participants: { participant_name: string }[];
}
```

POST-pyyntö lähetetään muuttujassa **reply** osoitteeseen **/api/competitions**. **POST**. **headers: { "Content-Type": "application/json" }** kertoo, että lähetettävä data on JSON-muodossa ja **body: JSON.stringify(competition)** muuntaa lähetettävän olion JSON-merkkijonoksi. Ehtorakenne tarkistaa, että palvelimen vasstaus on onnistunut. Mikäli HTTP-pyyntö ei syystä tai toisesta onnistunut,**throw new Error** muodostaa virheen, keskeyttää funktion suorittamisen ja lähettää virheilmoituksen. Muussa tapauksessa **setCompetition((prev) => [...prev, newCompetition]);** päivittää kilpailutiedot sovelluksen yhteiseen **competition**-tilaan liomalla uuden taulukon, johon kopioidaan kaikki aikaisemmat kilpailut sekä uusi kilpailu. Lopuksi **setActiveCompetition(newCompetition);** asettaa juuri luodun kilpailun aktiivista kilpailua merkitsevään **activeCompetition** tilaan.

### Uuden kilpailun aloituslomake.

Uuden kilpailun aloittaminen toteutettiin **StartCompetition.tsx**-komponentissa, johon tuotiin aluksi kontekstitiedostosta **useCompetition**-funktio sekä **newCompetition**-rajapinta. Näin ollen rajapintaa ja kilpailuun liittyviä funktioita voidaan hyödyntää osana komponenttia.

```TypeScript
import {
  useCompetition,
  type NewCompetition,
} from "../context/CompetitionContext";
```

Kontekstista saadaan tällöin haettua aiemmin esitelty **startCompetition**-funktio, joka nimetään tässä komponentissa uudestaan **createCompetition**-nimiseksi.

```TypeScript
const { startCompetition: createCompetition } = useCompetition();
```

Kilpailun tiedot syötetään Dialog-ikkunassa, joka avataan, kun aloitupainikkeen onClick-käsittelijä asettaa **startDialog**-tilan arvoksi **true**.

Dialogissa käyttäjälle näytetään tekstikenttä, johon hän voi syöttää kilpailun nimen, jonka **onChange**-käsittelijä välittää **CompetitionName**-tilamuuttujalle.

```JSX
<>
    <Button variant="contained" onClick={() => setStartDialog(true)}>
        Start
      </Button>
      <Dialog open={startDialog} onClose={() => setStartDialog(false)}>
        <DialogTitle>New competition</DialogTitle>
        <DialogContent>
          <Stack spacing={2}>
            <TextField
              id="name"
              label="competition name"
              variant="filled"
              value={competitionName}
              onChange={(event) => setCompetitionName(event.target.value)}
            />
          {/*JATKUU SEURAAVISSA SITAATEISSA. */}
    </>
      </>
```

Pelaajien lukumäärän syöttäminen toteutetaan alasvetovalikolla, josta käyttäjä voi valita 1-10 pelaajaa. Käyttäjän valitsema pelaajamäärä tuo näkyviin valitun määrän tekstikenttiä, joihin pelaajien nimet syötetään.
![Pelaajien määrän syöttäminen käyttöliittymässä](image-1.png)

Käyttäjän valitessa osallistujamäärän, alasvetovalikon onClick-käsittelijä kutsuu **handlePlayerNumber**-funktiota, joka muokkaa nimitaulukon pituuden vastaamaan valittua osallistujamäärää.

```JSX
<>
 <Stack spacing={2} direction="row">
    <FormControl fullWidth>
    <InputLabel id="how-many-players">Players</InputLabel>
    <Select
    labelId="player"
    id="player"
    value={playerNumber}
    label="player"
    onChange={handlePlayerNumber}
    >
    <MenuItem value={1}>1</MenuItem>
    {/*valuet 2-10 jätetty pois sitaatista luettavuuden vuoksi*/}
</Select>
                </>
                //JATKUU SEURAAVISSA SITAATEISSA.
```

**handlePlayerNumber** tallentaa käyttäjän syöttämän osallistujamäärän muuttujaan **playerCount** ja asettaa sen tilamuuttujan **playerNumber**-arvoksi. **Array.from(previousNames)=>** luo uuden taulukon, jonka pituudeksi tulee muuttujan **playerCount** arvo ja indeksiksi jokaisen yksittäisen olion paikka taulukossa. Taulukko tallennetaan tilamuuttujan **playerNames**-arvoksi
**previousNames[index] ?? "",** hakee aiemmin syötetyn nimen ja palauttaa oikeanpuoleisen arvon, jos vasemmanpuoleinen arvo on null tai undefined. Täten jos nimi löytyy aikaisemmasta taulukosta, se säilytetään. Mikäli nimi ei löydy, kyseiseen kohtaan tallennetaan tyhjä merkkijono ja osallistujien nimikentät pysyvät ajan tasalla valitun määrän kanssa.

```TypeScript
const handlePlayerNumber = (event: SelectChangeEvent<number>) => {
    const playerCount = event.target.value;
    setPlayerNumber(playerCount);
    setPlayerNames((previousNames) =>
      Array.from(
        { length: playerCount },
        (_, index) => previousNames[index] ?? "",
      ),
    );
  };
```

Osallistujien nimikentät muodostetaan käymällä **playerNames**-taulukko läpi map()-metodilla siten, että jokaiselle taulukon alkiolle luodaan oma **TextField**-syötekenttä.

```JSX
<Stack spacing={2}>
              {/* Each participant field stays in sync with the names used for validation. */}
              {playerNames.map((name, index) => (
                <TextField
                  key={index}
                  id={`player-${index}`}
                  label={`Player ${index + 1}`}
                  value={name}
                  // Unlock a field only after the previous participant has entered a name.
                  disabled={index > 0 && !playerNames[index - 1].trim()}
                  onChange={(event) => {
                    const updatedNames = [...playerNames];
                    updatedNames[index] = event.target.value;
                    setPlayerNames(updatedNames);
                  }}
                />
              ))}
            </Stack>
```

Kentän avaimeksi tulee **index**, jolloin listan alkiot saadaan erotetuksi toisistaan. **id** muodostaa tekstikentälle yksittäisen tunnisteen indeksin avulla, esim. "player-1". **label** näyttää osallistujan järjestysnumeron indeksin perusteella ja **value** määrittää kentässä näkyvän nimen.

Koska tehtävässä edellytettiin nimien syöttäminen yksitellen ja järjestyksessä, päätin asettaa tekstikentille disabled-arvon, joka poistaa tekstikentän käytöstä, jos seuraavat ehdot täyttyvät:

- **index > 0** = Tekstikenttä on pois käytöstä, jos sen indeksiarvo on 0.
- **!playerNames[index - 1]** = Tekstikenttä on pois käytöstä, jos edellisen indeksipaikan omaavalle tekstikentälle ei ole annettu arvoa.

Kierrosmäärän syöttäminen tapahtuu alasvetovalikossa, josta käyttäjä voi valita 1-10 kierrosta.

```JSX
<FormControl fullWidth>
                <InputLabel id="how-many-rounds">Rounds</InputLabel>
                <Select
                  labelId="round"
                  id="round"
                  value={roundNumber}
                  label="round"
                  disabled={
                    !playerNumber ||
                    !playerNames.every((name) => name.trim() !== "")
                  }
                  onChange={handleRoundNumber}
                >
                  <MenuItem value={1}>1</MenuItem>
                  <MenuItem value={2}>2</MenuItem>
                  <MenuItem value={3}>3</MenuItem>
                  <MenuItem value={4}>4</MenuItem>
                  <MenuItem value={5}>5</MenuItem>
                  <MenuItem value={6}>6</MenuItem>
                  <MenuItem value={7}>7</MenuItem>
                  <MenuItem value={8}>8</MenuItem>
                  <MenuItem value={9}>9</MenuItem>
                  <MenuItem value={10}>10</MenuItem>
                </Select>
              </FormControl>
```

Valikko on poistettu käytöstä seuraavilla **disabled** ehdoilla:

- **!playerNumber** = Jos pelaajamäärää ei ole asetettu
- **!playerNames.every((name) => name.trim() !== "")** = Jos jokin playerNames-kentän arvoista on tyhjä.

Tällöin kierrosmäärän valitseminen saadaan toteutetuksi vasta silloin, kun pelaajien määrä ja nimet on ilmoitettu.

> **HUOMIO** Alasvetovalikkojen määrän lisääminen syötetyn pelaajamäärän perusteella osoittautui itselleni turhan kunnianhimoiseksi tavoitteeksi ja aikani tämän kanssa kamppailtuani pyysin tekoälyä näyttämään ratkaisun. Kyseinen osa on siis tekoälyn (Copilot Fusion) antamaa koodia.

Pelin aloituspainikkeen aktivoimista varten loin **isStartDisabled** ja tilamuuttujat, joilla tarkistetaan että käyttäjä on syöttänyt pelin käynnistämiseen tarvittavat tiedot.

```TypeScript
 const hasAtLeastTwoPlayers = playerNames.length >= 2;
  const hasAllPlayerNames = playerNames.every((name) => name.trim() !== "");
  const hasRoundsSelected = roundNumber > 0;
  const isStartDisabled: boolean =
    !competitionName.trim() ||
    !hasAtLeastTwoPlayers ||
    !hasAllPlayerNames ||
    !hasRoundsSelected;
```

Muuttuja on tyypitelty boolean-arvoksi ja sen arvo on tosi, jos yksikin sen ehdoista täyttyy. Muuttujaa käytetään JSX-rakenteeseen upotetussa aloituspainikkeessa, joka on poistettu käytöstä aina silloin, kun **isStartDisabled** on arvoltaan **true**.

```JSX
<>
<Button
            variant="contained"
            disabled={isStartDisabled}
            onClick={handleStart}
          >
Start
</Button>

```

Tällöin painike aktivoituu vasta silloin, kun aloittamiseen tarvittavat tiedot on syötetty. Painike kutsuu handleStart-funktiota, joka aloittaa uuden kilpailun.

```TypeScript
  // Validate the form and submit the new competition.
  const handleStart = async () => {
    const name = competitionName.trim();
    if (!name) return;

    const participants = playerNames.map((playerName) => ({
      participant_name: playerName.trim(),
    }));

    if (participants.some((player) => !player.participant_name)) return;

    const newCompetitionInfo: NewCompetition = {
      competition_name: name,
      start_time: new Date().toISOString(),
      number_of_rounds: roundNumber,
      participants,
    };

    await createCompetition(newCompetitionInfo);
    setStartDialog(false);
  };
```

Aluksi funktio poistaa kilpailun nimestä ylimääräiset välilyönnit ja tallentaa sen **name**-muuttujaan. Mikäli nimi on tyhjä, return keskeyttää funktion suorittamisen.
Seuraavaksi funktio käy läpi **playerNames** taulukon map()-metodilla ja tallentaa muuttujaan **participants** uuden taulukon, jossa jokainen nimi on muodostettu uudeksi olioksi. trim() varmistaa, ettei nimiin jää ylimääräisiä välilyöntejä. Ehtorakenne varmistaa, että osallistujalistassa ei ole tyhjiä arvoja ja tarvittaessa katkaisee funktion suorituksen, jos yksikin nimi on jäänyt syöttämättä.

Uuden kilpailun tiedot tallennetaan **newCompetitionInfo**-olioon, joka noudattaa kontekstin **NewCompetition**-rajapintaa. Tällöin olioon tallennetaan kilpailun nimi, luontihetken päivämäärä ja kellonaika ISO-merkkijonona, valittu kierrosmäärä ja lista osallistujien nimistä. Lopuksi **await createCompetition(newCompetitionInfo);** lähettää tiedot kontekstin funktiolle, jolloin uuden kilpailun tiedot tallennetaan tietokantaan ja **setStartDialog(false)** sulkee dialog-ikkunan.

## Vaatimus 3

Kierrostulosta seurataan **RoundScores.tsx**-komponentissa, johon aluksi tuodaan Kontekstista **useCompetition**-funktio ja **RoundResults**-rajapinta.

```TypeScript
import {
  useCompetition,
  type RoundResult,
} from "../context/CompetitionContext";
```

```TypeScript
export interface RoundResult {
  round_number: number;
  round_points: number;
  participant_id: number;
}
```

Lisäksi päätin tässä komponentissa hyödyntää propia, jolla komponentti voi vastaanottaa pelin lopettamiseen käytettävän funktion. Tätä ei ollut järkevää tehdä kontekstissa, koska **onGameFinished**-funktiota ei tarvita useissa eri komponenteissa.

```TypeScript
interface RoundScoresPropr {
  onGameFinished: () => void;
}
```

**RoundResult**-komponentti ottaa propsina vastaan **onGameFinished**-funktion ja purkaa sen aaltosulkeilla ominaisuudesta muuttujaksi, jolloin sitä voidaan käyttää komponentin sisällä. Seuraavaksi kilpailukontekstista haetaan tarvittavat tiedot.

```TypeScript
const FollowRoundResult = ({ onGameFinished }: RoundScoresPropr) => {
  const {
    activeCompetition,
    roundResult,
    trackRoundResult: saveRoundResult,
  } = useCompetition();
```

- **activeCompetition** sisältää käynnissä olevan kilpailun tiedot. -**roundResult** sisältää tallennetut kierrostulokset.
- **saveRoundResult** nimetään uudestaan **trackRoundResult**-nimiseksi, jolloin sen käyttö on komponentissa selkeämpää.

Kierrostuloksen seuraamista varten on luotu kaksi tilamuuttujaa

```TypeScript
   const [roundNumber, setRoundNumber] = React.useState<number>(1);
  // Keep the current round's input values separate from the saved results.
  const [scoresByParticipant, setScoresByParticipant] = React.useState<
    Record<number, string>
  >({});
```

- **roundNumber** = koko pelin kierrostulokset.
- **scoresByParticipant** yksittäisen pelaajan kierrostulokset.

Käyttöliittymässä käyttäjälle renderöidään näkymä, jossa näkyy käynnissä oleva kierros, osallistujien nimet ja kokonaispisteet, syötekentät kierrospisteillä ja painike, jolla siirrytään seuraavaan kierrokseen.
![Kierrosseuranta käyttöliittymässä](image-2.png)

Käynnissä oleva kierros sekä kokonaiskierrosmäärä näytetään JSX rakenteessa string-literal syntaksilla.

```TypeScript
<>
<Stack direction="column" spacing={2}>
  <h2>{`Round ${roundNumber}/${activeCompetition?.number_of_rounds}`}</h2>
<Stack spacing={2} direction="column">
</>
```

- **{Round ${roundNumber}** = kyseessä oleva kierros
- **${activeCompetition?.number_of_rounds}** = hakee kokonaiskierrosten määrän activeCompetition- tilasta.

![Kierrostulos käyttöliittymässä](image-4.png)

npx prisma studio --url "file://$(pwd)/dev.db"

Kunkin käyttäjän kierrostulos tallennetaan muuttujaan **totalPoints** .

```JSX

    <>
        <Stack spacing={2} direction="column">
          {activeCompetition?.participants.map((participant) => {
            // Calculate this participant's total from all saved rounds.
            const totalPoints = roundResult
              .filter(
                (result) =>
                  result.participant_id === participant.participant_id,
              )
              .reduce((total, result) => total + result.round_points, 0);

                              {/*JATKUUM MYÖHEMMÄSSÄ SITAATISSA*/}
          </Stack>
```

map() käy yksitellen läpi jokaisen **activeCompetition**- taulukon osallistujan. Saadusta taulukosta valitaan filter() metodilla vain ne oliot, joiden **participant_id**-arvo vastaa käsiteltävän osallistujan id-numeroa. Näin saadaan kerättyä yksittäisen osallistujan kierrostulokset, jotka lasketaan yhteen reduce()-metodilla.
![Pelaajakohtainen kierrostulos käyttöliittymässä](image-3.png)

Pelaajan nimi ja kierrostulos renderöidään JSX-rakenteessa.

```JSX
<>
   <Stack
        direction={"column"}
        sx={{ alignItems: "flex-start", width: 220, flexShrink: 0 }}
      >
        <Typography>{participant.participant_name}</Typography>
        <Typography>Total points: {totalPoints}</Typography>
      </Stack>
      <TextField
        label={`${participant.participant_name} total / 5 throws`}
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
```

- Typography-kentissä näytetään pelaajan nimi ja kokonaispistemäärä.
- Textfield kentän labeliksi tulee pelaajan nimi, sekä lyhyt havainnollistava selitys kentän käyttötarkoituksesta.
- **value={scoresByParticipant[participant.participant_id] ?? ""}** hakee kenttään arvon **scoresByParticipant**-tilamuuttujasta id-tunnisteen perusteella. Jos kenttään ei ole asetettu pistemäärää, **?? ""** näyttää tyhjän merkkijonon.
- onChange-käsittelijä lisää osallistujan pisteet **scoresByParticipant**-taulukkoon. **...previous** kopioi aiemmat pisteet uuteen olioon, joka vastaa osallistujan **participant_id- arvoa**. Tällöin yksittäisen kierrostuloksen päivittäminen ei muuta muiden osallistujien pisteitä

> **Huomio:** Käytin yksittäisen osallistujan kierroskohtaisen pistemäärän laskemiseen tekoälyä. Yritin itse ratkaista tätä ensin yksin, sitten tekoälyn antamien sanallisten vinkkien kautta, mutta lopulta päädyin pyytämään havainnollistavan koodiesimerkin, jonka pohjalta rakensin alla olevan toiminnon.

```TypeScript
activeCompetition?.participants.map((participant) => {
            // Calculate this participant's total from all saved rounds.
            const totalPoints = roundResult
              .filter(
                (result) =>
                  result.participant_id === participant.participant_id,
              )
              .reduce((total, result) => total + result.round_points, 0);

```

> **Huomio2:** \_Ohjeistuksessa käskettiin toteuttamaan tehtävä suomalaisen mökkitikan muodossa, jossa heittoja on 5 kappaletta ja maksimipisteet ovat 50 pistettä/kierros. En ole varma, tarkoittiko tämä sitä, että vain pisterajoitukset tulee huomioida, vai olisiko heittoseura edellyttänyt omaa komponenttiaan. Tehtävä on valmiiksi jo varsin laaja, joten en ohjelmoinut erillistä seurantaa heittojen määrää varten.

> **Huomio3:** Vaatimuksen 3 määrittelyssä käskettiin huomioimaan maksimaalinen kierroskohtainen pistemäärä (max 50 pistettä/kierros). Toteutin pisterajoituksen kuitenkin kierrospainikkeen yhteydessä, joten koin paremmaksi välttää toistoa jo valmiiksi pitkässä raportissa, joten esittelen sen vaatimusta 4 raportoidessa.

## Vaatimus 4.

Kierrosseurantaan käytettävä painike on tehty **RoundScores.tsx**-komponentissa.

```JSX
<>
      <Button
          variant="contained"
          size="large"
          sx={{ width: 200, padding: 1, margin: 5 }}
          onClick={handleButtonClick}
          disabled={
            activeCompetition?.participants.some(
              (participant) => !scoresByParticipant[participant.participant_id],
            ) ||
            activeCompetition?.participants.some(
              (participant) =>
                Number(scoresByParticipant[participant.participant_id]) > 50 ||
                Number(scoresByParticipant[participant.participant_id]) < 0,
            )
          }
        >
          {activeCompetition && roundNumber < activeCompetition.number_of_rounds
            ? `Move to round ${roundNumber + 1}`
            : "End game"}
        </Button>
```

Jotta virheellisiä kierrostuloksia ei tallennettaisi, asetin painikkeen aktivoitumaan vasta, kun jokaisen käyttäjän kierrostulokset on merkitty. Käytin tähän some()-metodia, joka käy taulukon **activeCompetition?.participants** läpi ja palauttaa arvon **true**, jos ehto **!scoresByParticipant** täyttyy minkään taulukon alkion kohdalla. Lisäksi disabled-lohko tarkistaa myös, etteivät osallistujan pisteet ole yli 50 tai alle 0.

Koska painikkeen sisältö muuttuu viimeisellä kierroksella, tein sen sisältötekstiin ternary-ehtorakenteen, joka tarkistaa maksimikierrosmäärän **activeCompetition**- tilasta ja vertaa sitä **roundNumber**-tilan arvoon. Mikäli kierroksen numero on pienempi, kuin kierrosten kokonaislukumäärä, renderöidään painikkeeseen teksti, joka ilmoittaa siirtymisestä seuraavaan kierrokseen. Tämä saadaan ottamalla **roundNumber** tilan arvo ja lisäämällä siihen 1 string-literal syntaksissa.

![Kierrosmäärän seurauspainike käyttöliittymässä](image-5.png)

Jos kuluvan kierroksen arvo on yhtä suuri, kuin pelin maksimikierrosmäärä, painikkeeseen renderöidään teksti "End game".

![Kierrosmäärän seurauspainike käyttöliittymässä / viimeinen kierros.](image-6.png)

Jotta myös painikkeen toiminta muuttuisi viimeisellä kierroksella, tein komponenttiin asynkronisen funktion **handleButtonClick**, jota kutsutaan painikkeen onClick-käsittelijässä.

```TypeScript
 const handleButtonClick = async () => {
    if (!activeCompetition) {
      return;
    }

    await handleRoundResults();
    if (roundNumber >= activeCompetition.number_of_rounds) {
      onGameFinished();
    } else {
      setScoresByParticipant({});
      setRoundNumber((currentRound) => currentRound + 1);
    }
  };
```

**if(!activeCompetition)** tarkistaa ensin, onko kilpailu aktiivinen. Jos se ei ole, return-keskeyttää suorituksen.

Mikäli kilpailu on aktiivinen, funktio kutsuu kierrostulokset tallentavaa **handleRoundResults**-funktiota.**await** odottaa, että kierrostulokset on tallennettu, ennne seuraavaa toimintoa.

```TypeScript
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

```

Kun kilpailu on aktiivinen, **handleRoundResults** käy map()-metodilla läpi **activeCompetition.participants** taulukon ja muodostaa uuden **roundResultInfos** taulukon. Uuden taulukon jokaiseen olioon tallennetaan **RoundResult**-rajapinnan mukaisesti kierroksen numero, osallistujan pisteet numeromuotoiseksi muutettuna sekä osallistujan yksilöivä id-numero. Tämän jälkeen **Promise.all()**-funktion avulla käynnistetään jokaisen muodostetun kierrostuloksen tallennus kutsumalla kontekstista tuotua **saveRoundResult**-funktiota. **await** odottaa, että kaikki tallennusoperaatiot ovat valmistuneet, ennen kuin funktion suoritus jatkuu.

Kun kierrostulokset on tallennettu, suoritus palaa **handleButtonClick** funktioon, joka tarkistaa nykyisen **roundNumber**-arvon ja vertaa sitä **activeCompetition.number_of_rounds** arvoon.

```TypeScript
  await handleRoundResults();
    if (roundNumber >= activeCompetition.number_of_rounds) {
      onGameFinished();
    } else {
      setScoresByParticipant({});
      setRoundNumber((currentRound) => currentRound + 1);
    }
  };

```

Mikäli kierrosnumero on suurempi tai yhtä suuri, kuin kierrosten maksimimäärä, kutsutaan propina tuotua **onGameFinished()**-funktiota. Muussa tapauksessa siirrytään seuraavaan kierrokseen, jolloin **setScoresByParticipant({})** tyhjentää kierrospisteiden syötekentän ja **roundNumber** arvoon lisätään yksi.

```TypeScript
  await handleRoundResults();
    if (roundNumber >= activeCompetition.number_of_rounds) {
      onGameFinished();
    } else {
      setScoresByParticipant({});
      setRoundNumber((currentRound) => currentRound + 1);
    }
  };

```

**OnGameFinished**-välitetään **App.tsx**-komponentista ja sitä kutsuttaessa funktio asettaa tilan showResults arvoksi **true** Tällöin käyttöliittymään renderöidään **GameResults**- komponentti.

```JSX
//App.tsx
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
```

## Vaatimus 5.

Pelin tietojen näyttäminen toteutettiin komponentissa **GameResults.tsx**, johon tuodaan propina kilpailun tiedot **Competition**-rajapinnan mukaisena oliona, sekä **onBack**-funktio, jota käytetään paluupainikkeessa.

```TypeScript
interface GameResultsProps {
  competition: Competition;
  onBack: () => void;
}
```

Lisäksi kontekstista tuodaan kierrostuloksia merkitsevä **RoundResult**

```TypeScript
 const { roundResult } = useCompetition();
```

Kilpailun kokonaispistemäärät tallennetaan **results**-taulukkoon

```TypeScript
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
```

Operaation ensimmäisessä vaiheessa osallistujalista käydään läpi map()-metodilla ja luodaan uusi taulukko, jonka jokainen olio sisältää osallistujan alkuperäiset tiedot ja kaikilla kierroksilla keräämät kokonaispisteet. Seuraavaksi filter() valitsee **roundResult**-taulukosta vain ne kierrostulokset, joiden **participant_id** vastaa käsiteltävän osallistujan tunnistenumeroa. reduce()laskee valittujen kierrostulosten pisteet yhteen, jolloin joikaisen osallistujan kokonaispistemäärä saadaan laskettua. Lopuksi sort()-asettaa taulukon laskevaanjärjestykseen kokonaispisteiden perusteella.

![Lopputulosnäkymä käyttöliittymässä](image-7.png)

Osallistujien tunnisteet kerätään **participantIds**-muuttujaan muodostettavaan **set**-tietorakenteeseen. Koska **set**-rakenne sisältää vain yksilöllisiä arvoja, voi sama tunniste esiintyä siinä vain kerran.

```TypeScript
const participantIds = new Set(
    competition.participants.map((participant) => participant.participant_id),
  );
```

Rakenteen sisälä oleva map() käy osallistujalistan läpi ja poimii jokaisen osallistujan **participant_id**-arvon.

Seuraavaksi muuttujassa **hasResults** varmistetaan some()-metodilla, että tallennetuista kierrostuloksista löytyy vähintään yksi tulos, joka kuuluu kyseisen kilpailun osallistujalle.

```TypeScript
 const hasResults = roundResult.some((result) =>
    participantIds.has(result.participant_id),
  );
```

Jos vähintään yksi arvo löytyy, **hasResults** saa arvokseen **true**. Tällä tavoin erotetaan tilanne, jossa kilpailussa ei ole yhtään tallennettua tulosta.

Muuttuja **highestScore** hakee results-taulukon ensimmäisen osallistujan kokonaispistemäärän.

```TypeScript
 const highestScore = results[0]?.totalPoints;
```

Voittaja tallennetaan muuttujaan **winners**, joka tarkistaa ensin, onko **hasResults**-arvo **true**.

```TypeScript
   const winners = hasResults
    ? results.filter((result) => result.totalPoints === highestScore)
    : [];

```

Jos näin on, taulukosta haetaan filter()-metodilla kaikki osallistujat, joiden kokonaispistemäärä on yhtä suuri, kuin muuttujan **highestScore** arvo. Muussa tapauksessa **winners** saa arvokseen tyhjän taulukon.

JSX-rakenteessa tarkistetaan ensin **winners**-taulukon pituus. Jos se on tasan 1, käyttöliittymään renderöidään voittajan nimi ja pistemäärä.

```JSX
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

```

Mikäli voittajia on useita, **winners** käydään läpi map-metodilla ja tekstikenttään renderöidään lista voittajien nimistä pilkulla eroteltuna.

```JSX
 <Stack>
        <>
          {winners.length === 1 ? (
            <Typography>
              {" "}
              Winner is {winners[0].participant.participant_name} with{" "}
              {winners[0].totalPoints} points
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

```

## Vaatimus 6

Jotta paluupainikkeen toiminta olisi selkeämpää, kuvaan tässä vaiheessa lyhyesti **App.tsx**-komponentin rakennetta. En koe mielekkääksi liittää lainausta JSX-rakenteesta raporttiini, sillä kyseessä olisi varsin pitkä lainaus, joka hankaloittaisi tekstin luettavuutta. Selityksen kannalta on riittävää ymmärtää, että **App.tsx**-komponentin JSX-rakenteessa käyttöliittymä valitaan kilpailun tilan perusteella. Jos aktiivista kilpailua ei ole, näytetään kilpailun aloitusnäkymä ja aiempien kilpailujen lista. Valitun kilpailun tulokset avautuvat dialogiin. Jos aktiivinen kilpailu on käynnissä ja tuloksia ei vielä näytetä, renderöidään kierrosten pisteensyöttö. Viimeisen kierroksen jälkeen **showResults**-tila vaihtuu todeksi, jolloin näytetään pelin tulokset. Ehtorakenne varmistaa, että käyttäjälle näkyy kerrallaan tilanteeseen sopiva näkymä.

Paluupainike toteutetaan propina välitettävällä **onBack** funktiolla, jota kutsutaan paluupainikkeen onClick-käsittelijässä.

```JSX
  <Button onClick={onBack}>Back</Button>
```

Funktio luodaan **App.tsx**-komponentin JSX-rakenteessa, josta se välitetään **GameResults.tsx**-komponentille. Tästä syystä sen tuominen propina oli kontekstia luontevampaa, sillä **onBack**-funktiota tarvitaan vain näissä kahdessa komponentissa.

Kun **onBack**-funktio välitetään paluupainikkeelle, se asettaa **App.tsx**-komponentin **selectedCompetition** tilan arvoksi **null**. Tällöin **App.tsx** ehtorakenne renderöi käyttäjälle pelkän aloitusnäkymän.

```JSX

                      <GameResults
                        competition={selectedCompetition}
                        onBack={() => setSelectedCompetition(null)}
                      />

```

Tilanteessa, jossa käyttäjälle näytetään juuri päättyneen pelin tiedot, **selectedCompetition**-arvon tyhjentäminen ei kuitenkaan toimi, koska **activeCompetition**-arvo ei ole tyhjä, joten käyttäjä ohjattaisiin etusivun sijaan takaisin kilpailunäkymään. Tästä syystä tein kontekstitiedostoon **returnToHome**-funktion, joka asettaa **ActiveCompetition**-arvon nollaksi.

```TypeScript
const returnToHome = (): void => {
    setActiveCompetition(null);
  };
```

Juuri päättyneen pelin tiedot sulkiessa **returnToHome**-funktio välitetään **GamesList.tsx**-komponentille **onBack**-funktion yhteydessä. Tällöin aktiivinen kilpailu suljetaan ja **selectedCompetition** asetetaan muotoon **null**, jolloin käyttöliittymä renderöi sovelluksen etusivun.
