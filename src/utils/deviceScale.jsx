const BASE = {
  WIDTH: 960,
  HEIGHT: 540,
};

export const horizontalScale = (size) => {
  const WINDOW_WIDTH = window.innerWidth;

  return `${(WINDOW_WIDTH / BASE.WIDTH) * size}px`;
};

export const verticalScale = (size) => {
  const WINDOW_HEIGHT = window.innerHeight;

  return `${(WINDOW_HEIGHT / BASE.HEIGHT) * size}px`;
};

export const horizontalScaleNumber = (size) => {
  const WINDOW_WIDTH = window.innerWidth;

  return (WINDOW_WIDTH / BASE.WIDTH) * size;
};

export const verticalScaleNumber = (size) => {
  const WINDOW_HEIGHT = window.innerHeight;

  return (WINDOW_HEIGHT / BASE.HEIGHT) * size;
};
