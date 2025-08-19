import { PREFIXES } from "../../constants/navigation";
import { navController } from "./nav";
import { popupController } from "./popup";
import { sectionController } from "./section";
import { subnavController } from "./subnav";

export const focusNextElement = ({
  isRight,
  isLeft,
  isTop,
  isBottom,
  currentId,
  currentPrefix,
  dispatchFocus,
  prevSectionId,
  backItemId,
  backItemPrefix,
}) => {
  switch (currentPrefix) {
    case PREFIXES.NAV:
      return navController({
        isRight,
        isTop,
        isBottom,
        currentId,
        currentPrefix,
        prevSectionId,
        dispatchFocus,
      });
    case PREFIXES.SUB_NAV:
      return subnavController({
        isRight,
        isLeft,
        isTop,
        isBottom,
        currentId,
        currentPrefix,
        prevSectionId,
        dispatchFocus,
      });
    case PREFIXES.SECTION:
      return sectionController({
        isRight,
        isLeft,
        isTop,
        isBottom,
        currentId,
        currentPrefix,
        dispatchFocus,
      });
    case PREFIXES.POPUP:
      return popupController({
        isRight,
        isLeft,
        isTop,
        isBottom,
        currentId,
        currentPrefix,
        dispatchFocus,
        backItemId,
        backItemPrefix,
      });
    default:
      return navController({
        isRight,
        isTop,
        isBottom,
        currentId,
        currentPrefix,
        prevSectionId,
        dispatchFocus,
      });
  }
};
