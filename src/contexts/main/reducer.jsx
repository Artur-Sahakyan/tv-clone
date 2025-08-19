import { CHANGE_FOCUS_POSITION } from "./actionTypes";

const changeFocusPosition = (state, payload) => {
  const focusPosition = payload?.focusPosition;

  return {
    ...state,
    focusPosition,
  };
};

export const reducer = (state, action) => {
  const { type, payload } = action;

  switch (type) {
    case CHANGE_FOCUS_POSITION:
      return changeFocusPosition(state, payload);

    default:
      return state;
  }
};
