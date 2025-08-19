import classNames from "classnames";
import { horizontalScale } from "../../utils";
import { TEXT_TYPES } from "../../constants/textTypes";

export const Text = ({
  type = TEXT_TYPES.TITLE_MEDIUM,
  children,
  className,
  style,
  ...restProps
}) => {
  return (
    <p
      style={{ ...STYLES[type], ...style }}
      className={classNames("", className)}
      {...restProps}
    >
      {children}
    </p>
  );
};

const STYLES = {
  [TEXT_TYPES.DISPLAY_LARGE]: {
    fontSize: horizontalScale(36),
    fontWeight: 900,
  },
  [TEXT_TYPES.DISPLAY_MEDIUM]: {
    fontSize: horizontalScale(30),
    fontWeight: 700,
  },
  [TEXT_TYPES.DISPLAY]: {
    fontSize: horizontalScale(32),
    fontWeight: 500,
  },
  [TEXT_TYPES.HEADLINE_LARGE_BOLD]: {
    fontSize: horizontalScale(28),
    fontWeight: 500,
  },
  [TEXT_TYPES.HEADLINE_LARGE]: {
    fontSize: horizontalScale(28),
    fontWeight: 400,
  },
  [TEXT_TYPES.HEADLINE]: {
    fontSize: horizontalScale(24),
    fontWeight: 500,
  },
  [TEXT_TYPES.TITLE_LARGE]: {
    fontSize: horizontalScale(22),
    fontWeight: 400,
  },
  [TEXT_TYPES.TITLE_MEDIUM]: {
    fontSize: horizontalScale(16),
    fontWeight: 500,
  },
  [TEXT_TYPES.TITLE_NORMAL]: {
    fontSize: horizontalScale(16),
    fontWeight: 400,
  },
  [TEXT_TYPES.TITLE_SMALL]: {
    fontSize: horizontalScale(14),
    fontWeight: 400,
  },
  [TEXT_TYPES.LABEL_LARGE]: {
    fontSize: horizontalScale(14),
    fontWeight: 500,
  },
  [TEXT_TYPES.LABEL]: {
    fontSize: horizontalScale(12),
    fontWeight: 500,
  },
  [TEXT_TYPES.LABEL_SMALL]: {
    fontSize: horizontalScale(10),
    fontWeight: 400,
  },
};
