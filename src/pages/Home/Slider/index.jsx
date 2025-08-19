import { TEXT_TYPES } from "../../../constants/textTypes";
import { Text } from "../../../components/Text";
import { horizontalScale, verticalScale } from "../../../utils";
import { Button } from "../../../components/Button";
import { useCallback, useContext } from "react";
import { FocusContext } from "../../../contexts";
import { PlayIcon } from "../../../components/Icon";
import { useFocusFirstElement, usePrevious } from "../../../hooks";
import { FIRST_IDS, PREFIXES } from "../../../constants/navigation";
import { createSearchParams, useNavigate } from "react-router-dom";
import { PATHS } from "../../../constants/paths";

export const Slider = ({ sliderData }) => {
  const navigate = useNavigate();
  const { id, prefix } = useContext(FocusContext);
  const prevPrefix = usePrevious(prefix);

  const isOpenNavbar = useCallback(() => {
    return prefix === PREFIXES.NAV && prevPrefix === PREFIXES.SECTION;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefix]);

  useFocusFirstElement({
    id: FIRST_IDS.SECTION,
    prefix: PREFIXES.SECTION,
    condition: isOpenNavbar() ? false : sliderData?.content_id,
  });

  const handleOnPlay = ({ item }) => {
    navigate({
      pathname: PATHS.VIDEO,
      search: createSearchParams({ url: item.url }).toString(),
    });
  };

  return (
    <div style={STILES.main} className="w-full h-full bottomGradient">
      <div
        className="w-full h-full fade-in"
        key={sliderData?.id}
        style={STILES.box}
      >
        <div className="w-1/2">
          <Text
            type={TEXT_TYPES.HEADLINE_LARGE_BOLD}
            style={STILES.title}
            className="text-primary line-clamp-2"
          >
            {sliderData?.title}
          </Text>
          <div className="flex" style={STILES.labelWrapper}>
            {sliderData?.year ? (
              <Text
                type={TEXT_TYPES.LABEL}
                style={STILES.label}
                className="text-[#ffffffB3]"
              >
                {sliderData.year}
              </Text>
            ) : null}

            {sliderData?.category ? (
              <Text
                type={TEXT_TYPES.LABEL}
                style={STILES.label}
                className="text-[#ffffffB3]"
              >
                {sliderData.category}
              </Text>
            ) : null}

            {sliderData?.age_restriction ? (
              <Text
                type={TEXT_TYPES.LABEL}
                style={STILES.label}
                className="text-[#ffffffB3]"
              >
                {sliderData.age_restriction} +
              </Text>
            ) : null}
          </div>

          <div
            className="line-clamp-4 text-[#ffffffB3]"
            style={STILES.description}
            dangerouslySetInnerHTML={{ __html: sliderData?.content }}
          />
        </div>
        <div className="flex">
          <Button
            style={STILES.play}
            id="section-0-item-0"
            textStyle={{ marginLeft: 0 }}
            onClick={() => handleOnPlay({ item: sliderData })}
          >
            <div className="flex items-center">
              <PlayIcon
                color={id === "section-0-item-0" ? "#303030" : undefined}
              />
              <Text
                style={{ marginLeft: horizontalScale(8) }}
                type={TEXT_TYPES.TITLE_MEDIUM}
              >
                Play
              </Text>
            </div>
          </Button>
          <Button
            style={{
              ...STILES.addMyList,
              backgroundColor: id === "section-0-item-1" ? "white" : "#0f157e",
            }}
            id="section-0-item-1"
            textStyle={{ marginLeft: 0 }}
          >
            <div className="flex items-center">
              <Text
                type={TEXT_TYPES.TITLE_MEDIUM}
                style={{
                  marginLeft: horizontalScale(8),
                }}
              >
                See More
              </Text>
            </div>
          </Button>
        </div>
      </div>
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
  addMyList: {
    borderRadius: horizontalScale(12),
  },
  label: {
    marginRight: horizontalScale(12),
  },
  labelWrapper: {
    marginBottom: verticalScale(16),
  },
};
