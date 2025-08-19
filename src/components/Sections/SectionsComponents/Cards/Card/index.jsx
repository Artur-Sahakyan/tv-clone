import { horizontalScale, verticalScale } from "../../../../../utils";
import { createSearchParams, useNavigate } from "react-router-dom";
import { PATHS } from "../../../../../constants/paths";
import { useState } from "react";
import classNames from "classnames";

export const Card = ({ id, src, wrapperStyles, item, ...restProps }) => {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);

  const onClick = () => {
    navigate({
      pathname: PATHS.SINGLE_VOD,
      search: createSearchParams({ slug: item.slug }).toString(),
    });
  };

  return (
    <div style={{ ...STYLES.cardWrapper, ...wrapperStyles }}>
      <button
        id={id}
        onClick={onClick}
        style={{ ...STYLES.button }}
        className={classNames(
          "group overflow-hidden border-transparent focus:border-white outline-none relative",
          loaded ? "bg-transparent" : "bg-[#1E1E1E]"
        )}
        {...restProps}
      >
        <div style={STYLES.imageWrapper}>
          <img
            alt="banner"
            style={{ ...STYLES.image }}
            src={src}
            onLoad={() => setLoaded(true)}
            className={classNames(
              "w-full h-full object-cover group-focus:scale-110",
              loaded ? "" : "hidden"
            )}
          />
        </div>
      </button>
    </div>
  );
};

const STYLES = {
  cardWrapper: {
    width: horizontalScale(90),
  },
  imageWrapper: {
    width: horizontalScale(90),
    height: verticalScale(150),
  },
  button: {
    borderWidth: horizontalScale(2),
  },
  image: {},
};
