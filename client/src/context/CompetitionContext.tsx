import { createContext, useEffect, useState, useContext } from "react";

export interface RoundResult {
  round_number: number;
  round_points: number;
  participant_id: number;
}

export interface Participant {
  participant_id: number;
  participant_name: string;
  competition_id: number;
  roundResults: RoundResult[];
}

export interface Competition {
  competition_id: number;
  competition_name: string;
  start_time: string;
  number_of_rounds: number;
  participants: Participant[];
}

//Contains all the information needed for a new competition.
export interface NewCompetition {
  competition_name: string;
  start_time: string;
  number_of_rounds: number;
  participants: { participant_name: string }[];
}

//Tracks whether dialog for removing a contestant is open or closed.
export interface RemoveParticipantDialog {
  participant: Participant | null; // Contains the selected participant or null, if participant isn't chosen.
  open: boolean;
}

//CompetitionContext contains the values which the context is meant to provide.
export interface CompetitionContext {
  roundResult: RoundResult[];
  participant: Participant[];
  competition: Competition[];
  startCompetition: (competition: NewCompetition) => Promise<void>;
  removeParticipantDialog: RemoveParticipantDialog;
  setRemoveParticipantDialog: (
    removeParticipantDialog: RemoveParticipantDialog,
  ) => void;
}

//Creates the context object
export const CompetitionContext = createContext<CompetitionContext | null>(
  null,
);

// Defines the props to be included in provider component. Children are ReactNodes, which represents a React element to render.
interface Props {
  children: React.ReactNode;
}

// Provider creates the states for the competition, participants and round results. They all begin as empty arrays.
export const CompetitionProvider = ({ children }: Props) => {
  const [competition, setCompetition] = useState<Competition[]>([]);
  const [participant, setParticipant] = useState<Participant[]>([]);
  const [roundResult, setRoundResult] = useState<RoundResult[]>([]);
  const [removeParticipantDialog, setRemoveParticipantDialog] =
    useState<RemoveParticipantDialog>({
      participant: null,
      open: false,
    });

  //Function uses POST to add a new competition to the database.
  const startCompetition = async (
    competition: NewCompetition,
  ): Promise<void> => {
    const reply = await fetch("/api/competitions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(competition),
    });

    const newCompetition: Competition = await reply.json();

    setCompetition((prev) => [...prev, newCompetition]);
  };

  // SHOULD ADD A VERIFICATION TO USEFFECT IN CASE OF INCORRECT RESPONSES. WILL ADD IF I HAVE TIME.
  useEffect(() => {
    let ignore = false;

    const startCompetition = async (): Promise<void> => {
      const reply = await fetch("/api/competitions");
      const data: Competition[] = await reply.json();

      if (!ignore) {
        setCompetition(data);
      }
    };
    startCompetition();
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <CompetitionContext
      value={{
        roundResult,
        participant,
        competition,
        startCompetition,
        removeParticipantDialog,
        setRemoveParticipantDialog,
      }}
    >
      {children}
    </CompetitionContext>
  );
};
export const useCompetition = (): CompetitionContext => {
  const context = useContext(CompetitionContext);

  if (!context) {
    throw new Error(
      "UseCompetition hook must be used inside CompetitionProvider",
    );
  }
  return context;
};
