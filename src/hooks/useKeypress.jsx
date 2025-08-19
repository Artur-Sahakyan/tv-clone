import { useEffect } from "react";

export const useKeypress = (cb) => {
  useEffect(() => {
    window.addEventListener("keydown", cb);
    return () => window.removeEventListener("keydown", cb);
  }, [cb]);
};
