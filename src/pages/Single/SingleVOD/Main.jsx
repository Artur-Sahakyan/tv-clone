import { horizontalScale, verticalScale } from "../../../utils";
import { AddToListIcon, PlayIcon } from "../../../components/Icon";
import { createSearchParams, useNavigate } from "react-router-dom";
import { TEXT_TYPES } from "../../../constants/textTypes";
import { Button } from "../../../components/Button";
import { PATHS } from "../../../constants/paths";
import { FocusContext } from "../../../contexts";
import { Text } from "../../../components/Text";
import { useContext } from "react";

export const Main = ({ data }) => {
  const navigate = useNavigate();
  const { id } = useContext(FocusContext);

  const handleOnPlay = () => {
    navigate({
      pathname: PATHS.VIDEO,
      search: createSearchParams({ url: data.url }).toString(),
    });
  };

  return (
    <div className="w-full h-full overflow-hidden">
      <div
        className="absolute bottomGradient w-full h-full z-20"
        style={STILES.box}
      >
        <div style={{ width: horizontalScale(600) }} className="h-full">
          <Text type={TEXT_TYPES.HEADLINE_LARGE}>{data?.title}</Text>
          <div className="flex" style={STILES.labelWrapper}>
            {data?.year ? (
              <Text
                type={TEXT_TYPES.LABEL}
                style={STILES.label}
                className="text-[#ffffffB3]"
              >
                {data?.year}
              </Text>
            ) : null}

            {data?.age_restriction ? (
              <Text
                type={TEXT_TYPES.LABEL}
                style={STILES.label}
                className="text-[#ffffffB3]"
              >
                {data?.age_restriction} +
              </Text>
            ) : null}
          </div>

          <div
            className="line-clamp-4 text-[#ffffffB3]"
            dangerouslySetInnerHTML={{ __html: data?.content }}
            style={STILES.description}
          />

          <div className="flex flex-col" style={STILES.buttonsWrapper}>
            <Button
              style={STILES.play}
              id="section-0-item-0"
              className="relative"
              onClick={handleOnPlay}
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
              id="section-1-item-0"
              style={{
                borderRadius: horizontalScale(12),
                height: horizontalScale(40),
              }}
            >
              <div className="flex items-center">
                <AddToListIcon
                  color={id === "section-1-item-0" ? "#303030" : undefined}
                />
                <Text
                  style={{ marginLeft: horizontalScale(8) }}
                  type={TEXT_TYPES.TITLE_MEDIUM}
                >
                  Add to My List
                </Text>
              </div>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const STILES = {
  box: {
    paddingLeft: horizontalScale(24),
    paddingTop: verticalScale(58),
  },

  buttonsWrapper: {
    width: horizontalScale(340),
  },
  play: {
    height: horizontalScale(40),
    marginBottom: verticalScale(8),
    borderRadius: horizontalScale(12),
  },

  title: { marginBottom: verticalScale(12) },
  description: {
    width: horizontalScale(600),
    marginBottom: verticalScale(28),
    fontSize: horizontalScale(16),
  },

  addMyList: { borderRadius: horizontalScale(12) },
  label: {
    marginRight: horizontalScale(12),
  },
  labelWrapper: {
    marginBottom: verticalScale(16),
  },
};
