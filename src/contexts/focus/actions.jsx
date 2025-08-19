import { CHANGE_CURRENT_ELEMENT } from "./actionTypes";

export const changeCurrentElement = ({
  id,
  prefix,
  prevSectionId,
  modalBackId,
  modalBackPrefix,
}) => {
  return {
    type: CHANGE_CURRENT_ELEMENT,
    payload: { id, prefix, prevSectionId, modalBackId, modalBackPrefix },
  };
};
