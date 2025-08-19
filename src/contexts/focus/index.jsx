import { createContext, useReducer } from "react";
import { reducer } from "./reducer";
import { FIRST_IDS, PREFIXES } from "../../constants/navigation";

const FocusContext = createContext(null);

const initialState = {
  id: FIRST_IDS.NAV,
  prefix: PREFIXES.NAV,
  prevSectionId: null,
  modalBackId: null,
  modalBackPrefix: null,
};

export const FocusContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <FocusContext.Provider value={{ ...state, dispatch }}>
      {children}
    </FocusContext.Provider>
  );
};

export { FocusContext };
