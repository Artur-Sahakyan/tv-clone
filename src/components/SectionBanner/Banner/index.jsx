import { horizontalScale, verticalScale } from "../../../utils";
import { Content } from "./Data/Content";
import { Media } from "./Data/Media";
import classNames from "classnames";

export const Banner = ({ bannerData }) => {
  return (
    <div style={STILES.main} className="w-full h-full flex">
      <div className="w-2/6" />
      <div className="w-2/3" />
      <div
        key={bannerData?.id}
        style={STILES.contentBox}
        className={classNames(
          "w-1/2 z-20 absolute",
          "before:bg-gradient-to-r before:from-background before:via-background before:via-[60%] before:to-[transparent]",
          "before:absolute before:top-0 before:z-[-9] before:h-[100%] before:w-[100%] max-sm:before:content-none"
        )}
      >
        <Content bannerData={bannerData} />
      </div>

      {bannerData ? (
        <div className="absolute right-0 top-0" style={STILES.bannerBox}>
          <div
            className="z-10 absolute w-full h-full right-0 top-0 topGradient"
            style={STILES.bannerBg}
          />
          <Media bannerData={bannerData} />
        </div>
      ) : null}
    </div>
  );
};

const STILES = {
  main: {
    height: verticalScale(400),
    marginLeft: horizontalScale(58),
  },
  contentBox: {
    height: verticalScale(400),
    paddingLeft: horizontalScale(24),
    paddingRight: horizontalScale(24),
    paddingTop: verticalScale(58),
  },
  bannerBox: {
    width: horizontalScale(600),
  },
  bannerBg: { height: verticalScale(400) },
};
