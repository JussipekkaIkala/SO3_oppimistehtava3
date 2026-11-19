import { useRef } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";

import { useCompetition } from "../context/CompetitionContext";

const startNewtCompetition = () => {
  const { startCompetition } = useCompetition();
};
