import { CHANGE_CURRENT_ELEMENT } from "./actionTypes";

const changeCurrentElement = (state, payload) => {
  const { id, prefix, prevSectionId, modalBackId, modalBackPrefix } = payload;

  return {
    ...state,
    id: id || state.id,
    prefix: prefix || state.prefix,
    modalBackId: modalBackId === undefined ? state.modalBackId : modalBackId,
    modalBackPrefix:
      modalBackPrefix === undefined ? state.modalBackPrefix : modalBackPrefix,
    prevSectionId:
      prevSectionId === undefined ? state.prevSectionId : prevSectionId,
  };
};

export const reducer = (state, action) => {
  const { type, payload } = action;

  switch (type) {
    case CHANGE_CURRENT_ELEMENT:
      return changeCurrentElement(state, payload);
    default:
      return state;
  }
};
