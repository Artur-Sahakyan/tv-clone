import { FIRST_IDS, PREFIXES } from "../../constants/navigation";
import { focusEl, getElement } from "./shared";

const onBottom = ({ currentId, currentPrefix, dispatchFocus }) => {
  const idNumber = currentId.split("-")[1];
  const newIdNumber = Number(idNumber) + 1;
  const newId = `subnav-${newIdNumber}`;
  const newEl = getElement(newId);

  if (newEl) {
    focusEl({ el: newEl, prefix: currentPrefix, id: newId, dispatchFocus });
  }
};

const onTop = ({ currentId, currentPrefix, dispatchFocus }) => {
  const idNumber = currentId.split("-")[1];
  const newIdNumber = Number(idNumber) - 1;
  const newId = `subnav-${newIdNumber}`;
  const newEl = getElement(newId);
  if (newEl) {
    focusEl({ el: newEl, prefix: currentPrefix, id: newId, dispatchFocus });
  }
};

const onRight = ({ dispatchFocus, prevSectionId }) => {
  const prevEl = getElement(prevSectionId);
  const firstEl = getElement(FIRST_IDS.SECTION);

  if (prevEl || firstEl) {
    focusEl({
      el: prevEl || firstEl,
      prefix: PREFIXES.SECTION,
      id: prevEl ? prevSectionId : FIRST_IDS.SECTION,
      dispatchFocus,
    });
  }
};

const onLeft = ({ dispatchFocus }) => {
  const newNavId = FIRST_IDS.NAV;
  const newNavEl = getElement(newNavId);
  if (newNavEl) {
    focusEl({
      el: newNavEl,
      prefix: PREFIXES.NAV,
      id: newNavId,
      dispatchFocus,
    });
  }
};

export const subnavController = ({
  isRight,
  isLeft,
  isTop,
  isBottom,
  currentId,
  currentPrefix,
  prevSectionId,
  dispatchFocus,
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
  if (isLeft) {
    onLeft({ dispatchFocus });
  }
};
