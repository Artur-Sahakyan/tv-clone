import { FocusContextProvider, MainContextProvider } from "./contexts";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Main } from "./components/Main";
import { StrictMode } from "react";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <FocusContextProvider>
        <MainContextProvider>
          <Main />
        </MainContextProvider>
      </FocusContextProvider>
    </BrowserRouter>
  </StrictMode>
);
