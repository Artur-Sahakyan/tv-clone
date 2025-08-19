import { Search } from "./Search";
import { SearchText } from "./SearchText";

export const Filter = ({
  onSubmitSearchValue,
  q,
  genres,
  searchResult,
  getSearchResult,
  setSearchResult,
}) => {
  return (
    <>
      <Search
        q={q}
        onSubmitSearchValue={onSubmitSearchValue}
        getSearchResult={getSearchResult}
        genres={genres}
        setSearchResult={setSearchResult}
      />

      <SearchText genres={genres} q={q} searchResult={searchResult} />
    </>
  );
};
