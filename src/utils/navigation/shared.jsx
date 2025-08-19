import { changeCurrentElement } from "../../contexts/focus/actions";

export const getElement = (id) => {
  if (!id) {
    return null;
  }

  const el = document.getElementById(id);

  if (el) {
    return el;
  }

  return null;
};

export const focusEl = ({
  el,
  prefix,
  id,
  prevSectionId,
  dispatchFocus,
  modalBackId,
  modalBackPrefix,
}) => {
  if (el) {
    el.focus();
    dispatchFocus(
      changeCurrentElement({
        id,
        prefix,
        prevSectionId,
        modalBackId,
        modalBackPrefix,
      })
    );
  }
};
