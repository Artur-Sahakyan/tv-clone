import { FIRST_IDS, PREFIXES } from "../../constants/navigation";
import { focusEl, getElement } from "./shared";

const getIdNumbers = (id) => {
  const splittedEls = id.split("-");
  const filteredEls = splittedEls.filter(
    (el) => el !== "section" && el !== "item"
  );

  return {
    sectionNumber: Number(filteredEls[0]),
    itemNumber: Number(filteredEls[1]),
  };
};

const onBottom = ({ currentId, currentPrefix, dispatchFocus }) => {
  const { sectionNumber, itemNumber } = getIdNumbers(currentId);
  const newSectionNumber = sectionNumber + 1;
  const newId = `section-${newSectionNumber}-item-${itemNumber}`;
  const newEl = getElement(newId);

  if (newEl) {
    focusEl({ el: newEl, prefix: currentPrefix, id: newId, dispatchFocus });
  } else {
    const newSectionFirstElementId = `section-${newSectionNumber}-item-0`;
    const newSectionFirstElement = getElement(newSectionFirstElementId);

    if (newSectionFirstElement) {
      focusEl({
        el: newSectionFirstElement,
        prefix: currentPrefix,
        id: newSectionFirstElementId,
        dispatchFocus,
      });
    } else {
      const newSectionNumber = sectionNumber + 2;
      const newId = `section-${newSectionNumber}-item-0`;
      const newEl = getElement(newId);
      if (newEl) {
        focusEl({ el: newEl, prefix: currentPrefix, id: newId, dispatchFocus });
      } else {
        const newSectionNumber = sectionNumber + 3;
        const newId = `section-${newSectionNumber}-item-0`;
        const newEl = getElement(newId);
        if (newEl) {
          focusEl({
            el: newEl,
            prefix: currentPrefix,
            id: newId,
            dispatchFocus,
          });
        }
      }
    }
  }
};

const onTop = ({ currentId, currentPrefix, dispatchFocus }) => {
  const { sectionNumber, itemNumber } = getIdNumbers(currentId);
  const newSectionNumber = sectionNumber - 1;
  const newId = `section-${newSectionNumber}-item-${itemNumber}`;
  const newEl = getElement(newId);

  if (newEl) {
    focusEl({ el: newEl, prefix: currentPrefix, id: newId, dispatchFocus });
  } else {
    const newSectionFirstElementId = `section-${newSectionNumber}-item-0`;
    const newSectionFirstElement = getElement(newSectionFirstElementId);

    if (newSectionFirstElement) {
      focusEl({
        el: newSectionFirstElement,
        prefix: currentPrefix,
        id: newSectionFirstElementId,
        dispatchFocus,
      });
    } else {
      const newSectionNumber = sectionNumber - 2;
      const newId = `section-${newSectionNumber}-item-0`;
      const newEl = getElement(newId);
      if (newEl) {
        focusEl({ el: newEl, prefix: currentPrefix, id: newId, dispatchFocus });
      } else {
        const newSectionNumber = sectionNumber - 3;
        const newId = `section-${newSectionNumber}-item-0`;
        const newEl = getElement(newId);
        if (newEl) {
          focusEl({
            el: newEl,
            prefix: currentPrefix,
            id: newId,
            dispatchFocus,
          });
        }
      }
    }
  }
};

const onRight = ({ currentId, currentPrefix, dispatchFocus }) => {
  const { sectionNumber, itemNumber } = getIdNumbers(currentId);
  const newItemNumber = itemNumber + 1;
  const newId = `section-${sectionNumber}-item-${newItemNumber}`;
  const newEl = getElement(newId);

  if (newEl) {
    focusEl({ el: newEl, prefix: currentPrefix, id: newId, dispatchFocus });
  }
};

const onLeft = ({ currentId, currentPrefix, dispatchFocus }) => {
  const { sectionNumber, itemNumber } = getIdNumbers(currentId);
  const newItemNumber = itemNumber - 1;
  const newId = `section-${sectionNumber}-item-${newItemNumber}`;
  const newEl = getElement(newId);

  if (newEl) {
    focusEl({ el: newEl, prefix: currentPrefix, id: newId, dispatchFocus });
  } else {
    const newSubnavId = FIRST_IDS.SUB_NAV;
    const newSubnavEl = getElement(newSubnavId);

    if (newSubnavEl) {
      focusEl({
        el: newSubnavEl,
        prefix: PREFIXES.SUB_NAV,
        id: newSubnavId,
        prevSectionId: currentId,
        dispatchFocus,
      });
    } else {
      const newNavId = FIRST_IDS.NAV;
      const newNavEl = getElement(newNavId);

      if (newNavEl) {
        focusEl({
          el: newNavEl,
          prefix: PREFIXES.NAV,
          id: newNavId,
          prevSectionId: currentId,
          dispatchFocus,
        });
      }
    }
  }
};

export const sectionController = ({
  isRight,
  isLeft,
  isTop,
  isBottom,
  currentId,
  currentPrefix,
  dispatchFocus,
}) => {
  if (isBottom) {
    onBottom({ currentId, currentPrefix, dispatchFocus });
  }
  if (isTop) {
    onTop({ currentId, currentPrefix, dispatchFocus });
  }
  if (isRight) {
    onRight({ currentId, currentPrefix, dispatchFocus });
  }
  if (isLeft) {
    onLeft({ currentId, currentPrefix, dispatchFocus });
  }
};
