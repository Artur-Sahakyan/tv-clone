export const addSearchParam = ({
  searchParams,
  setSearchParams,
  key,
  value,
}) => {
  const params = new URLSearchParams(searchParams);
  params.set(key, value);
  setSearchParams(`?${params.toString()}`);
};

export const removeSearchParam = ({ searchParams, setSearchParams, key }) => {
  const params = new URLSearchParams(searchParams);
  params.delete(key);
  setSearchParams(`?${params.toString()}`);
};

export const replaceSearchParams = ({
  searchParams,
  setSearchParams,
  key,
  value,
}) => {
  const params = new URLSearchParams(searchParams);
  params.forEach((_, paramKey) => {
    params.delete(paramKey);
  });
  params.set(key, value);
  setSearchParams(`?${params.toString()}`);
};

export const clearSearchParams = ({ setSearchParams }) => {
  setSearchParams("");
};

export const getSearchParam = ({ searchParams, key }) => {
  const params = new URLSearchParams(searchParams);
  return params.get(key);
};
