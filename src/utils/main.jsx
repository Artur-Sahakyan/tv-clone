// Removed platform-specific key registration
export const registerTizenKeys = () => {};

export const compareVersions = ({ localVersion, lastVersion }) => {
  if (localVersion && lastVersion) {
    const localVersionNumbers = localVersion
      .split(".")
      .map((num) => parseInt(num));
    const lastVersionNumbers = lastVersion
      .split(".")
      .map((num) => parseInt(num));

    const len = Math.max(localVersionNumbers.length, lastVersionNumbers.length);

    for (let i = 0; i < len; i++) {
      const localVersionNum = localVersionNumbers[i] || 0;
      const lastVersionNum = lastVersionNumbers[i] || 0;

      if (localVersionNum !== lastVersionNum) {
        return localVersionNum > lastVersionNum ? 1 : -1;
      }
    }

    return 0;
  } else {
    return 0;
  }
};

export const getSectionNumber = (id) => {
  if (id) {
    const splittedEls = id?.split?.("-");
    const filteredEls = splittedEls?.filter?.(
      (el) => el !== "section" && el !== "item"
    );
    const sectionNumber = filteredEls?.[0];
    return sectionNumber;
  }
};

export const showSpacing = ({ currentSectionNumber, sectionIndex, length }) => {
  const isActiveSection =
    currentSectionNumber && sectionIndex !== length - 1
      ? Number(currentSectionNumber) === Number(sectionIndex)
      : false;

  return isActiveSection;
};

export const handleUnauthorized = ({ errors, navigate }) => {
  let isUnauthorized = false;

  if (errors && errors?.length) {
    (errors || []).forEach((error) => {
      if (error?.extensions?.response?.status === 401) {
        isUnauthorized = true;
      }
    });
  }

  if (isUnauthorized) {
    localStorage.removeItem("token");
    localStorage.removeItem("locale");
    // Previously closed all modals. No modals now.
    if (navigate) {
      // navigate(PATHS.AUTH);
    }
  }
};

export const getPlatform = (deviceInfo) => {
  return deviceInfo?.type;
};

export const arrayN = (n = 1) => {
  return Array.from(Array(n).keys());
};

export const transformDate = (inputDate) => {
  if (!inputDate) {
    return null;
  }

  const date = new Date(inputDate);
  const now = new Date();

  function formatTime(date) {
    let hours = date.getHours();
    let minutes = date.getMinutes();
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    return `${hours}:${minutes}`;
  }

  if (date.toDateString() === now.toDateString()) {
    return formatTime(date);
  } else {
    const day = date.getDate();
    const month = date.getMonth() + 1;

    const formattedDay = String(day).length <= 1 ? `0${day}` : day;
    const formattedMont = String(month).length <= 1 ? `0${month}` : month;

    return `${formatTime(date)} ${formattedDay}/${formattedMont}`;
  }
};

export function throttle(func, limit) {
  let lastFunc;
  let lastRan;

  return function (context, ...args) {
    if (!lastRan) {
      func.apply(context, args);
      lastRan = Date.now();
    } else {
      clearTimeout(lastFunc);
      lastFunc = setTimeout(() => {
        if (Date.now() - lastRan >= limit) {
          func.apply(context, args);
          lastRan = Date.now();
        }
      }, limit - (Date.now() - lastRan));
    }
  };
}

export const formatEpgUrl = ({ url, date, start_date, end_date }) => {
  const startTime = `${date} ${start_date}`;
  const endTime = `${date} ${end_date}`;
  const from = new Date(startTime).getTime() / 1000;
  const to = new Date(endTime).getTime() / 1000;

  const index = url.indexOf("embed.html");
  const startSlice = url.slice(0, index);

  const formattedUrl = `${startSlice}archive-${from}-${to - from}.m3u8`;
  return formattedUrl;
};
