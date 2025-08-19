import { useSearchParams } from "react-router-dom";
import { HorizontalList } from "../../../components/HorizontalList";
import { useFocus } from "../../../hooks";
import { Text } from "../../../components/Text";
import {
  addSearchParam,
  getSearchParam,
  horizontalScale,
  verticalScale,
} from "../../../utils";
import classNames from "classnames";
import { TEXT_TYPES } from "../../../constants/textTypes";

const getGenreImageStyle = ({ image }) => {
  return {
    backgroundImage: `url(${image})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };
};

export const Genres = ({ genres, genresList, searchResultLoading }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  useFocus(false, "center", "center");

  const changeGenres = (id) => {
    if (searchResultLoading) {
      return null;
    }

    let newGenres =
      JSON.parse(getSearchParam({ searchParams, key: "genres" })) || [];

    if (newGenres.includes(id)) {
      newGenres = newGenres.filter((el) => el !== id);
    } else {
      newGenres.push(id);
    }

    addSearchParam({
      searchParams,
      setSearchParams,
      key: "genres",
      value: JSON.stringify(newGenres),
    });
  };

  if (!genresList || !genresList?.length) {
    return null;
  }

  return (
    <HorizontalList style={STYLES.block}>
      {genresList.map((genre, index) => {
        const { id, name, image } = genre;
        const isActive = (JSON.parse(genres) || []).includes(Number(id));

        return (
          <div key={index} id={`focus-section-1-item-${index}`}>
            <button
              style={{
                ...STYLES.genre,
                ...getGenreImageStyle({ image }),
              }}
              className={classNames(
                "outline-none flex items-center justify-center bg-secondary-300 text-white focus:border-white",
                { "border-main": isActive },
                { "border-transparent": !isActive }
              )}
              onClick={() => changeGenres(Number(id))}
              key={id}
              id={`section-1-item-${index}`}
            >
              <Text type={TEXT_TYPES.TITLE_MEDIUM}>{name}</Text>
            </button>
          </div>
        );
      })}
    </HorizontalList>
  );
};

const STYLES = {
  block: {
    marginBottom: verticalScale(24),
  },
  genre: {
    width: horizontalScale(196),
    minWidth: horizontalScale(196),
    height: verticalScale(106),
    borderRadius: horizontalScale(12),
    borderWidth: horizontalScale(2),
    marginRight: horizontalScale(14),
  },
};
