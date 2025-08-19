import { useState } from "react";
import { TEXT_TYPES } from "../../constants/textTypes";
import { BUTTON_TYPES } from "../../constants/buttonTypes";
import { horizontalScale, verticalScale } from "../../utils";
import { Text } from "../Text";
import classNames from "classnames";

export const Button = ({
  type = BUTTON_TYPES.FILLED,
  Icon,
  iconColor,
  children,
  style,
  className,
  textClassName,
  textStyle,
  ...restProps
}) => {
  const [isFocus, setIsFocus] = useState(false);
  const textType =
    type === BUTTON_TYPES.FILLED
      ? TEXT_TYPES.LABEL_LARGE
      : TEXT_TYPES.TITLE_MEDIUM;

  return (
    <button
      onClick={() => setIsFocus(true)}
      onFocus={() => setIsFocus(true)}
      onBlur={() => setIsFocus(false)}
      style={{ ...STYLES[type], ...style }}
      className={classNames(CLASSES[type], className)}
      {...restProps}
    >
      {type === BUTTON_TYPES.ICON && Icon ? (
        <Icon width={20} height={20} color={isFocus ? "#303030" : "#E3E3E3"} />
      ) : (
        <div className="flex items-center">
          {Icon ? (
            <Icon
              width={18}
              height={18}
              color={iconColor || (isFocus ? "#303030" : "#E3E3E3")}
            />
          ) : null}
          <Text
            className={classNames("", textClassName)}
            type={TEXT_TYPES[textType]}
            style={
              type === BUTTON_TYPES.FILLED
                ? { marginLeft: horizontalScale(6), ...textStyle }
                : { marginLeft: horizontalScale(12), ...textStyle }
            }
          >
            {children}
          </Text>
        </div>
      )}
    </button>
  );
};

const STYLES = {
  [BUTTON_TYPES.FILLED]: {
    paddingLeft: horizontalScale(16),
    paddingRight: horizontalScale(16),
    paddingTop: verticalScale(10),
    paddingBottom: verticalScale(10),
    borderRadius: horizontalScale(40),
  },
  [BUTTON_TYPES.ICON]: {
    width: horizontalScale(44),
    height: horizontalScale(44),
  },
  [BUTTON_TYPES.LARGE]: {
    paddingLeft: horizontalScale(16),
    paddingRight: horizontalScale(16),
    paddingTop: verticalScale(12),
    paddingBottom: verticalScale(12),
    borderRadius: horizontalScale(14),
    width: horizontalScale(320),
  },
  [BUTTON_TYPES.LARGE_SMALL]: {
    paddingLeft: horizontalScale(16),
    paddingRight: horizontalScale(16),
    paddingTop: verticalScale(12),
    paddingBottom: verticalScale(12),
    borderRadius: horizontalScale(14),
    width: horizontalScale(240),
  },
};

const CLASSES = {
  [BUTTON_TYPES.FILLED]:
    "outline-none bg-secondary-200 text-primary focus:text-secondary-300 focus:bg-white disabled:text-primary disabled:bg-secondary-200 disabled:opacity-40",
  [BUTTON_TYPES.ICON]:
    "outline-none bg-secondary-200 focus:bg-white disabled:bg-secondary-200 disabled:opacity-40 flex items-center justify-center rounded-full",
  [BUTTON_TYPES.LARGE]:
    "outline-none bg-transparent text-primary focus:text-secondary-300 focus:bg-white disabled:text-primary disabled:bg-secondary-200 disabled:opacity-40",
  [BUTTON_TYPES.LARGE_SMALL]:
    "outline-none bg-transparent text-primary focus:text-secondary-300 focus:bg-white disabled:text-primary disabled:bg-secondary-200 disabled:opacity-40",
};
