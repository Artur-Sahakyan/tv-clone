import { useLocation } from "react-router-dom";
import { useContext, useEffect } from "react";
import { useKeypress } from "../hooks";
import { changeFocusPosition } from "../contexts/main/actions";
import { KEY_CODES } from "../constants/keyCodes";
import { App } from "./App";
import { changeCurrentElement } from "../contexts/focus/actions";
import { focusNextElement } from "../utils";
import { FOCUS_POSITIONS } from "../constants/focusPositions";
import { FocusContext, MainContext } from "../contexts";

export const Main = () => {
  const {
    id,
    prefix,
    prevSectionId,
    dispatch: dispatchFocus,
  } = useContext(FocusContext);
  const { dispatch: dispatchMain } = useContext(MainContext);

  const { pathname } = useLocation();
  useKeypress(handleKeydownEvent);

  function handleKeydownEvent(event) {
    const keyCode = event.keyCode || event.which;
    const isRight = keyCode === KEY_CODES.RIGHT;
    const isLeft = keyCode === KEY_CODES.LEFT;
    const isTop = keyCode === KEY_CODES.TOP;
    const isBottom = keyCode === KEY_CODES.BOTTOM;

    if (event?.target?.selectionStart && isLeft) {
      return;
    }

    dispatchMain(
      changeFocusPosition(
        isRight || isLeft
          ? FOCUS_POSITIONS.HORIZONTAL
          : FOCUS_POSITIONS.VERTICAL
      )
    );

    focusNextElement({
      isRight,
      isLeft,
      isTop,
      isBottom,
      currentId: id,
      currentPrefix: prefix,
      prevSectionId,
      dispatchFocus,
    });
  }

  useEffect(() => {
    if (pathname) {
      dispatchFocus(changeCurrentElement({ prevSectionId: null }));
    }
  }, [dispatchFocus, pathname]);

  return <App />;
};
