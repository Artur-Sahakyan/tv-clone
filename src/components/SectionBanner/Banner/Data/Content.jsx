import { TEXT_TYPES } from "../../../../constants/textTypes";
import { Text } from "../../../Text";
import { horizontalScale, verticalScale } from "../../../../utils";

export const Content = ({ bannerData }) => {
  const { title, content, year, age_restriction } = bannerData || {};

  return (
    <div className="fade-in">
      <Text
        style={STILES.title}
        type={TEXT_TYPES.HEADLINE_LARGE_BOLD}
        className="line-clamp-2"
      >
        {title}
      </Text>
      <div className="flex" style={STILES.labelWrapper}>
        {year ? (
          <Text
            type={TEXT_TYPES.LABEL}
            style={STILES.label}
            className="text-[#ffffffB3]"
          >
            {year}
          </Text>
        ) : null}

        {age_restriction ? (
          <Text
            type={TEXT_TYPES.LABEL}
            style={STILES.label}
            className="text-[#ffffffB3]"
          >
            {age_restriction} +
          </Text>
        ) : null}
      </div>
      <div
        className="line-clamp-4 text-[#ffffffB3]"
        dangerouslySetInnerHTML={{ __html: content }}
        style={{ fontSize: horizontalScale(16) }}
      />
    </div>
  );
};

const STILES = {
  main: { height: verticalScale(400) },
  box: {
    paddingLeft: horizontalScale(24),
    paddingRight: horizontalScale(24),
    paddingTop: verticalScale(58),
  },
  title: { marginBottom: verticalScale(12) },
  description: {
    marginBottom: verticalScale(28),
    fontSize: horizontalScale(16),
  },
  play: {
    borderRadius: horizontalScale(12),
    marginRight: horizontalScale(12),
  },
  addMyList: { borderRadius: horizontalScale(12) },
  label: {
    marginRight: horizontalScale(12),
  },
  labelWrapper: {
    marginBottom: verticalScale(16),
  },
};
