import { createContext, useEffect, useState } from "react";

export interface RoundResult {
  round_number: number;
  round_points: number;
  participant_id: number;
}

export interface Participant {
  participant_id: number;
  participant_name: string;
  competition_id: number;
  roundResult: RoundResult[];
}

export interface Competition {
  competition_id: number;
  competition_name: string;
  start_time: string;
  number_of_rounds: number;
  participants: Participant[];
}

export interface StartDialog {
  open: boolean;
}

export interface RemoveParticipantDialog {
  participant: Participant | null;
  open: boolean;
}

export interface CompetitionContext {
  roundResult: RoundResult[];
  participant: Participant[];
  competition: Competition[];
  startDialog: boolean;
  removeParticipantDialog: boolean;
  setStartDialog: (open: boolean) => void;
  setRemoveParticipantDialog: (open: boolean) => void;
}

export const CompetitionContext = createContext<CompetitionContext | null>(
  null,
);
interface Props {
  children: React.ReactNode;
}

export const CompetitionProvider = ({ children }: Props) => {
  const [competiton, setCompetition] = useState<Competition[]>([]);
  const [participant, setParticipant] = useState<Participant[]>([]);
  const [roundResults, setRoundResults] = useState<RoundResult[]>([]);
  const [startDialog, setStartDialog] = useState<StartDialog>({
    open: false,
  });
  const [removeParticipantDialog, setRemoveParticipantDialog] =
    useState<RemoveParticipantDialog>({
      participant: null,
      open: false,
    });
};
