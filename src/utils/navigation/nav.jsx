import { FIRST_IDS, PREFIXES } from "../../constants/navigation";
import { focusEl, getElement } from "./shared";

const onBottom = ({ currentId, currentPrefix, dispatchFocus }) => {
  const idNumber = currentId.split("-")[1];
  const newIdNumber = Number(idNumber) + 1;
  const newId = `nav-${newIdNumber}`;
  const newEl = getElement(newId);

  if (newEl) {
    focusEl({ el: newEl, prefix: currentPrefix, id: newId, dispatchFocus });
  }
};

const onTop = ({ currentId, currentPrefix, dispatchFocus }) => {
  const idNumber = currentId.split("-")[1];
  const newIdNumber = Number(idNumber) - 1;
  const newId = `nav-${newIdNumber}`;
  const newEl = getElement(newId);
  if (newEl) {
    focusEl({ el: newEl, prefix: currentPrefix, id: newId, dispatchFocus });
  }
};

const onRight = ({ dispatchFocus, prevSectionId }) => {
  const newSubnavId = FIRST_IDS.SUB_NAV;
  const newSubnavEl = getElement(newSubnavId);
  if (newSubnavEl) {
    focusEl({
      el: newSubnavEl,
      prefix: PREFIXES.SUB_NAV,
      id: newSubnavId,
      dispatchFocus,
    });
  } else {
    const newSectionId = prevSectionId || FIRST_IDS.SECTION;
    const newSectionEl =
      getElement(newSectionId) || getElement(FIRST_IDS.SECTION);

    if (newSectionEl) {
      focusEl({
        el: newSectionEl,
        prefix: PREFIXES.SECTION,
        id: newSectionId,
        dispatchFocus,
      });
    }
  }
};

export const navController = ({
  isRight,
  isTop,
  isBottom,
  currentId,
  currentPrefix,
  dispatchFocus,
  prevSectionId,
}) => {
  if (isBottom) {
    onBottom({ currentId, currentPrefix, dispatchFocus });
  }
  if (isTop) {
    onTop({ currentId, currentPrefix, dispatchFocus });
  }
  if (isRight) {
    onRight({ dispatchFocus, prevSectionId });
  }
};
