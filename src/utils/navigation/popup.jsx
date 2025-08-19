import { focusEl, getElement } from "./shared";

const getIdNumbers = (id) => {
  const splittedEls = id.split("-");
  const filteredEls = splittedEls.filter((el) => el !== "popup");

  return {
    itemNumber: Number(filteredEls[0]),
  };
};

const onBottom = ({
  currentId,
  currentPrefix,
  dispatchFocus,
  backItemId,
  backItemPrefix,
}) => {
  const { itemNumber } = getIdNumbers(currentId);

  const newId = `popup-${itemNumber + 1}`;
  const newEl = getElement(newId);

  if (newEl) {
    focusEl({ el: newEl, prefix: currentPrefix, id: newId, dispatchFocus });
  } else {
    const item = getElement(backItemId);

    if (item) {
      focusEl({
        el: item,
        prefix: backItemPrefix,
        id: backItemId,
        dispatchFocus,
      });
    }
  }
};

const onTop = ({ currentId, currentPrefix, dispatchFocus }) => {
  const { itemNumber } = getIdNumbers(currentId);

  const newId = `popup-${itemNumber - 1}`;
  const newEl = getElement(newId);

  if (newEl) {
    focusEl({ el: newEl, prefix: currentPrefix, id: newId, dispatchFocus });
  }
};

export const popupController = ({
  isTop,
  isBottom,
  currentId,
  currentPrefix,
  dispatchFocus,
  backItemId,
  backItemPrefix,
}) => {
  if (isBottom) {
    onBottom({
      currentId,
      currentPrefix,
      dispatchFocus,
      backItemId,
      backItemPrefix,
    });
  }
  if (isTop) {
    onTop({ currentId, currentPrefix, dispatchFocus });
  }
};
