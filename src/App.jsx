import { FocusContextProvider, MainContextProvider } from "./contexts";
import { BrowserRouter } from "react-router-dom";
import { Main } from "./components/Main";

function App() {
  return (
    <BrowserRouter>
      <FocusContextProvider>
        <MainContextProvider>
          <Main />
        </MainContextProvider>
      </FocusContextProvider>
    </BrowserRouter>
  );
}

export default App;
