import { useEffect, useState } from "react";
import { Text } from "../../../components/Text";
import { verticalScale } from "../../../utils";

export const SearchText = ({ genres, q, searchResult, genresList }) => {
  const [title, setTitle] = useState(null);

  useEffect(() => {
    if (!q && !JSON.parse(genres)?.length) {
      setTitle(null);
    } else {
      const currentGenreIds = JSON.parse(genres);
      const currentGenreNames = [];

      if (currentGenreIds?.length && genresList && genresList?.length) {
        genresList.forEach((element) => {
          if (currentGenreIds.includes(Number(element.id))) {
            currentGenreNames.push(element.name);
          }
        });
      }

      const searchText = q ? `"${q}"` : "";
      const genresText = currentGenreNames?.length
        ? `${q ? `and` : ""} "${currentGenreNames?.join(", ")}"`
        : "";

      const newTitle = `Search Result for ${searchText} ${genresText}`;
      setTitle(newTitle);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [genres, genresList, searchResult, searchResult?.length]);

  if (!title) {
    return null;
  }

  return (
    <Text style={STYLES.box} className="break-all whitespace-pre-wrap">
      {title}
    </Text>
  );
};

const STYLES = {
  box: {
    paddingBottom: verticalScale(16),
  },
};
