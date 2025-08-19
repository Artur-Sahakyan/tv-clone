import classNames from "classnames";
import { horizontalScale } from "../../utils";

export const Container = ({ children, className, style }) => {
  return (
    <div
      style={{ ...STILES.main, ...style }}
      className={classNames("relative", className)}
    >
      {children}
    </div>
  );
};

const STILES = {
  main: {
    marginLeft: horizontalScale(82),
    marginRight: horizontalScale(24),
  },
};
