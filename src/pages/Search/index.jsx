import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FIRST_IDS, PREFIXES } from "../../constants/navigation";
import { Container } from "../../components/Container";
import { verticalScale } from "../../utils";
import { TwoBlocksContainer } from "../../components/TwoBlocksContainer";
import { Filter } from "./Filter";
import { useFocusFirstElement } from "../../hooks/useFocusFirstElement";
import { useFocus } from "../../hooks";

export const Search = () => {
  const [searchResult, setSearchResult] = useState(null);
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q");
  const genres = searchParams.get("genres");

  useFocus();
  useFocusFirstElement({
    id: FIRST_IDS.SECTION,
    prefix: PREFIXES.SECTION,
    condition: true,
  });

  const onSubmitSearchValue = (event) => {
    event.preventDefault();

    if (q?.length === 0 && !JSON.parse(genres)?.length) {
      setSearchResult([]);
    }
  };

  // Change result when change genres
  useEffect(() => {
    setSearchResult([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [genres]);

  return (
    <Container
      className="w-full relative overflow-hidden"
      style={STYLES.container}
    >
      <TwoBlocksContainer
        num={25}
        renderFixedBlock={() => (
          <Filter
            setSearchResult={setSearchResult}
            onSubmitSearchValue={onSubmitSearchValue}
            searchResult={searchResult}
            genres={genres}
            q={q}
          />
        )}
        renderMainBlock={() => null}
      />
    </Container>
  );
};

const STYLES = {
  container: {
    marginTop: verticalScale(24),
  },
};
