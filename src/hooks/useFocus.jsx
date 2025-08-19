import { useContext, useEffect } from "react";
import { FocusContext, MainContext } from "../contexts";
import { FOCUS_POSITIONS } from "../constants/focusPositions";

export const useFocus = (withTitle, block = "start", inline = "center") => {
  const { id } = useContext(FocusContext);
  const { focusPosition } = useContext(MainContext);

  useEffect(() => {
    if (!withTitle) {
      const el =
        document.getElementById(`focus-${id}`) || document.getElementById(id);
      if (el) {
        el.scrollIntoView({ block, inline });
      }
    } else {
      let focusedId = id;
      let el = null;
      if (focusPosition === FOCUS_POSITIONS.VERTICAL) {
        const parts = focusedId.split("-");
        focusedId = `${parts[0]}-${parts[1]}`;
        el = document.getElementById(`focus-${focusedId}`);
      } else {
        el = document.getElementById(`${focusedId}`);
      }

      if (el) {
        el.scrollIntoView({ block, inline });

        const parts = id.split("-");
        const newFocusedId = `${parts[0]}-${parts[1]}`;
        const newEl = document.getElementById(`focus-${newFocusedId}`);

        if (newEl) {
          newEl.scrollIntoView({ block, inline });
        }
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
};
