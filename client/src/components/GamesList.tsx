import { ListItemText, Accordion, Grid } from "@mui/material";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  useCompetition,
  type Competition,
} from "../context/CompetitionContext";
import { useState } from "react";

//Props used when displaying information about a certain game.
interface GamesListProps {
  onShowSummary: (game: Competition) => void;
}

//Function displays summary of a game.
const GamesList = ({ onShowSummary }: GamesListProps) => {
  const { competition } = useCompetition();

  //State and function that are used to track accordion panel.
  const [expanded, setExpanded] = useState<string | false>(false);
  const handleChange =
    (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  // Sort a copy so rendering does not mutate the context-owned list.
  const sortGamesByDate = (): Competition[] =>
    [...competition].sort(
      (a, b) =>
        new Date(b.start_time).getTime() - new Date(a.start_time).getTime(),
    );
  return (
    <>
      <div>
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
            {" "}
            <Grid
              container
              component="ul"
              spacing={2}
              sx={{ listStyle: "none", m: 0, p: 0 }}
            >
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
              ))}
            </Grid>
          </AccordionDetails>
        </Accordion>
      </div>
    </>
  );
};

export default GamesList;
