import { horizontalScale } from "../../utils/deviceScale";

export const AddToList = ({ width = 22, height = 22, color = "#E3E3E3" }) => {
  return (
    <svg
      width={horizontalScale(width)}
      height={horizontalScale(height)}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1.66602 5H11.666V6.66667H1.66602V5ZM1.66602 8.33333H11.666V10H1.66602V8.33333ZM14.9993 8.33333H13.3327V11.6667H9.99935V13.3333H13.3327V16.6667H14.9993V13.3333H18.3327V11.6667H14.9993V8.33333ZM8.33268 13.3333H1.66602V11.6667H8.33268V13.3333Z"
        fill={color}
      />
    </svg>
  );
};
