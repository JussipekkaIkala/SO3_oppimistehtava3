import { StrictMode } from "react"; // StrictMode acts as a quality checker, helping identify potential issues early in development.
import { createRoot } from "react-dom/client"; // Converts HTML code into a hierarchical tree structure, allowing programming languages to dynamically read and modify the page's content, styles, and elements.
import App from "./App.tsx";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { CompetitionProvider } from "./context/CompetitionContext.tsx";

// Make shared competition state available to the entire application.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CompetitionProvider>
      <App />
    </CompetitionProvider>
  </StrictMode>,
);
