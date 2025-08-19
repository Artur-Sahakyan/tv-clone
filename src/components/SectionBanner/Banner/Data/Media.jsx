import { verticalScale } from "../../../../utils";

export const Media = ({ bannerData, isFullScreen }) => {
  const { poster_image } = bannerData || {};

  return (
    <img
      key={poster_image}
      src={poster_image}
      alt="img"
      style={{ height: isFullScreen ? "100%" : verticalScale(400) }}
      className="w-full h-full fade-in object-cover"
    />
  );
};
