import { createContext, useReducer } from "react";
import { reducer } from "./reducer";

const MainContext = createContext(null);

const initialState = {
  focusPosition: null,
};

export const MainContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <MainContext.Provider value={{ ...state, dispatch }}>
      {children}
    </MainContext.Provider>
  );
};

export { MainContext };
