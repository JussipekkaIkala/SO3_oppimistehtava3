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
  returnToHome: () => void;
  competition: Competition[];
  activeCompetition: Competition | null;
  trackRoundResult: (roundResult: RoundResult) => Promise<void>;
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

// Provider creates the states needed when operating the application
export const CompetitionProvider = ({ children }: Props) => {
  const [competition, setCompetition] = useState<Competition[]>([]);
  const [participant] = useState<Participant[]>([]);
  const [roundResult, setRoundResult] = useState<RoundResult[]>([]);
  // Clear the active game so the app can return to its home view.
  const returnToHome = (): void => {
    setActiveCompetition(null);
  };
  const [activeCompetition, setActiveCompetition] =
    useState<Competition | null>(null);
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
    if (!reply.ok) {
      throw new Error(
        `Saving competition failed ${reply.status}, ${reply.statusText}`,
      );
    }
    const newCompetition: Competition = await reply.json();

    setCompetition((prev) => [...prev, newCompetition]);
    setActiveCompetition(newCompetition);
  };

  // Save a round score and keep the server response in shared state.
  const trackRoundResult = async (roundResult: RoundResult): Promise<void> => {
    const reply = await fetch("/api/roundResults", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(roundResult),
    });
    if (!reply.ok) {
      //Checks that the reply is successfull
      throw new Error(
        `Saving round result failed: ${reply.status} ${reply.statusText}`,
      );
    }
    const newRoundResult: RoundResult = await reply.json();
    setRoundResult((prev) => [...prev, newRoundResult]);
  };
  //useEffect fetches competition from server when Provider is activated
  useEffect(() => {
    // Ignore a response that arrives after the provider has unmounted.
    let ignore: boolean = false;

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
  // useEffect fetches the round results from server, when Provider is activated.
  useEffect(() => {
    // Ignore a response that arrives after the provider has unmounted.
    let ignore: boolean = false;

    const trackRoundResult = async (): Promise<void> => {
      const reply = await fetch("/api/roundResults");
      const data: RoundResult[] = await reply.json();

      if (!ignore) {
        setRoundResult(data);
      }
    };
    trackRoundResult();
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
        returnToHome,
        removeParticipantDialog,
        setRemoveParticipantDialog,
        trackRoundResult,
        activeCompetition,
      }}
    >
      {children}
    </CompetitionContext>
  );
};
export const useCompetition = (): CompetitionContext => {
  const context = useContext(CompetitionContext);

  if (!context) {
    // Fail fast when a component uses the hook outside its provider.
    throw new Error(
      "UseCompetition hook must be used inside CompetitionProvider",
    );
  }
  return context;
};
