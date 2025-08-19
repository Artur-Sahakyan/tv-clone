import { useCallback, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { NUMBER_KEY_CODES } from "../../../constants/numberKeyCodes";
import { SearchIcon } from "../../../components/Icon";
import { addSearchParam, horizontalScale, verticalScale } from "../../../utils";

export const Search = ({
  q,
  onSubmitSearchValue,
  getSearchResult,
  genres,
  setSearchResult,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const onChangeSearchValue = (event) => {
    const value = event.target.value;

    addSearchParam({
      searchParams,
      setSearchParams,
      key: "q",
      value: value,
    });

    if (!value?.length && JSON.parse(genres)?.length) {
      getSearchResult({
        q,
        genres: JSON.parse(genres) || [],
      });
    }

    if (!value?.length && !JSON.parse(genres)?.length) {
      setSearchResult([]);
    }
  };

  const onChangeWithRemoteControl = useCallback(
    (remoteControlValue) => {
      const newValue = `${q}${remoteControlValue}`;

      addSearchParam({
        searchParams,
        setSearchParams,
        key: "q",
        value: newValue,
      });
    },
    [q, searchParams, setSearchParams]
  );

  useEffect(() => {
    function onKeydown(event) {
      const keyCode = event.keyCode || event.which;

      if (NUMBER_KEY_CODES[String(keyCode)]) {
        onChangeWithRemoteControl(NUMBER_KEY_CODES[String(keyCode)]);
      }
    }

    window.addEventListener("keydown", onKeydown);
    return () => window.removeEventListener("keydown", onKeydown);
  }, [onChangeWithRemoteControl]);

  return (
    <form style={STYLES.form} onSubmit={onSubmitSearchValue}>
      <div className="relative flex items-center">
        <div style={STYLES.searchIconWrapper} className="absolute">
          <SearchIcon />
        </div>
        <input
          style={STYLES.input}
          placeholder="Search"
          autoComplete="off"
          className="w-full bg-secondary-300 outline-none border-2 border-transparent focus:border-white"
          id="section-0-item-0"
          type="text"
          value={q || ""}
          onChange={onChangeSearchValue}
          onFocus={(event) => {
            const length = event?.target?.value?.length;
            if (length) {
              const position = Number(length);
              setTimeout(() => {
                event.target.setSelectionRange(position, position);
              });
            }
          }}
        />
      </div>
    </form>
  );
};

const STYLES = {
  form: {
    marginBottom: verticalScale(18),
  },
  searchIconWrapper: {
    left: horizontalScale(20),
  },
  input: {
    paddingLeft: horizontalScale(60),
    paddingRight: horizontalScale(20),
    paddingTop: verticalScale(14),
    paddingBottom: verticalScale(14),
    borderRadius: horizontalScale(40),
    fontSize: horizontalScale(16),
  },
};
