# Oppimistehtävä 3 : Tikanheiton tulossovellus

> Tehtävänäsi on toteuttaa React-tekniikoin sovellus tikanheittokilpailun tulosten ylläpitoon ja kilpailun seurantaan. Voit vaihtoehtoisesti valita joko perinteisemmän selainpohjaisen React-dom -toteutuksen (Vite) tai React Native -toteutuksen. Käyttöliittymän toteutukseen voit käyttää vapaavalintaista komponenttikirjastoa. Ainoa ehto toteutukselle on, että sen sovellustasoinen tilanhallinta tulee perustua Reactin context -tekniikkaan.

## Perusvaatimukset

1. Sovelluksen aloitusnäkymässä on listaus kaikista sovelluksella tallennetuista kilpailuista aikajärjestyksessä (uusin ensin). Kunkin kilpailun nimi voi olla ohjelmallisesti koostettu kilpailun aloituksessa, esim. "Mökkitikka 12.7.2026 klo 15:00". Käyttäjän ei tarvitse tätä syöttää, mutta se on sallittua.
2. Uuden kilpailun lisääminen alkaa kilpailijoiden ja kierrosmäärän syöttämisellä uudessa näkymässä.

- Kilpailijoiden nimet syötetään yksi kerrallaan, kunnes kilpailijalista on valmis.
- Kilpailijoiden jälkeen syötetään pelattavien kierrosten määrä (1-10), joka kysytään vapaavalinnaisella komponentilla.
- Valmis kilpailijalista ja kierrosmäärä vahvistetaan "Aloita kilpailu" -painikkeella. Listassa täytyy olla vähintään kaksi nimeä ja valittu kierrosmäärä ennen kuin painike aktivoituu.

3. Kierroskohtaisessa näkymässä otsikkona on kyseisen kierroksen numero/kokonaiskierrokset esim. "Kierros 1/5". Otsikon alla on kilpailjat listattuna allekain, syöttökentät kilpailijoiden tällä kierroksella saamien pisteiden määrälle ja tähän asti kerättyjen pisteiden kokonaismäärä kilpailijakohtaisesti. Tikanheittokilpailun muotona on suomalainen "mökkitikka", jossa jokaisella kierroksella heitetään 5 tikkaa ja pisteitä voi tulla 0-50. Vain kierroksen yhteistulos kirjataan, ei yksittäisiä heittoja.
4. Tulosten syöttäminen vahvistetaan painikkeella "Siirry kierrokseen x/y", jossa luvut tulevat pelin mukaan. Viimeisellä kierroksella painikkeessa lukee "Näytä lopputulokset"
5. Lopputulosnäkymässä osallistujalista on järjestetty pisteiden mukaan voittajasta alkaen. Kilpailun voittaja(t) nimetään erikseen listan yllä esim. "Kilpailun voitti Mikko!". Ota huomioon tasapelin mahdollisuus.
6. Lopputulosnäkymästä voidaan palata sovelluksen etusivulle ja pelattu kilpailu tulee näkyviin listaukseen. Kilpailun nimeä painamalla saa näkyviin koosteen kilpailusta.

## Tietokannan rakenne

Päätin tehtävässä keskittyä tarkemmin tietokannan ja sovelluksen rautalankamallin suunnitteluun jo ennen varsinaisen koodin kirjoittamista. Tätä varten hahmottelin ensin yksinkertaisen tietokantarakenteen ja kysyin tekoälyltä siihen parannusehdotuksia. Alkuperäisessä suunnitelmassani en tehnyt erillistä _roundResult_-taulukkoa, mutta päädyin lisäämään tämän tekoälyltä saamieni neuvojen perustella. Lisäksi _participant_ ja _RoundResult_-taulujen liittäminen yhdistelmäavaimella oli tekoälyn antama vinkki.

Tehtävä ei edellyttänyt Prisma ORM:in käyttöä, joten päätin jättää sen pois, koska halusin harjoitella SQL:n käyttöä.

| `competition`      | Tyyppi      | Rajoite |
| ------------------ | ----------- | ------- |
| `competition_id`   | `integer`   | PK      |
| `competition_name` | `text`      |         |
| `start_time`       | `timestamp` |         |
| `number_of_rounds` | `integer`   | 1–10    |

| `participant`      | Tyyppi    | Rajoite                           |
| ------------------ | --------- | --------------------------------- |
| `participant_id`   | `integer` | PK                                |
| `participant_name` | `text`    |                                   |
| `competition_id`   | `integer` | FK → `competition.competition_id` |

| `round_result`   | Tyyppi    | Rajoite                               |
| ---------------- | --------- | ------------------------------------- |
| `participant_id` | `integer` | PK, FK → `participant.participant_id` |
| `round_number`   | `integer` | PK                                    |
| `round_points`   | `integer` | 0–50                                  |

- `round_result`-taulun `participant_id` ja `round_number` muodostavat yhdessä yhdistelmäpääavaimen. Näin samalla osallistujalla voi olla enintään yksi tulos kullakin kierroksella. Kilpailun kokonaispisteet voidaan laskea kierrostuloksista, joten niitä ei tarvitse tallentaa erikseen.

- Kilpailussa pitää olla vähintään kaksi osallistujaa; tämä määrä tarkistetaan sovelluslogiikassa. Kierrosmäärän (1–10) ja kierrospisteiden (0–50) rajat voidaan asettaa tietokantarajoitteilla. Kierrosnumeron pitää lisäksi olla enintään kyseisen kilpailun kierrosmäärä; tämän ehdon tarkistaminen tehdään sovelluslogiikassa. Kilpailijoiden lukumäärää ei tallenneta erilliseen sarakkeeseen, vaan se voidaan laskea `participant`-taulusta.
