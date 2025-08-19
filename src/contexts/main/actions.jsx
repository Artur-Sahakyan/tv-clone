import { CHANGE_FOCUS_POSITION } from "./actionTypes";

export const changeFocusPosition = (focusPosition) => {
  return {
    type: CHANGE_FOCUS_POSITION,
    payload: { focusPosition },
  };
};
