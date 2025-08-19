import { useContext, useEffect } from "react";
import { FocusContext } from "../contexts";
import { focusEl } from "../utils/navigation/shared";

export const useFocusFirstElement = ({ id, prefix, condition }) => {
  const { dispatch: dispatchFocus } = useContext(FocusContext);

  useEffect(() => {
    const firstElement = document.getElementById(id);

    if (firstElement && condition) {
      focusEl({
        el: firstElement,
        prefix: prefix,
        id: id,
        dispatchFocus,
      });
    }
  }, [dispatchFocus, id, prefix, condition]);
};
