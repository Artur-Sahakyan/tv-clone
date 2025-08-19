import { horizontalScale } from "../../utils/deviceScale";

export const Search = ({ width = 18, height = 18, color = "#C4C7C5" }) => {
  return (
    <svg
      width={horizontalScale(width)}
      height={horizontalScale(height)}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="8.5" cy="7.5" r="6.5" stroke={color} />
      <path d="M13 13L17 17" stroke={color} strokeLinecap="round" />
    </svg>
  );
};
