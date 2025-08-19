import { horizontalScale } from "../../utils/deviceScale";

export const Play = ({ width = 22, height = 22, color = "#E3E3E3" }) => {
  return (
    <svg
      width={horizontalScale(width)}
      height={horizontalScale(height)}
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1.83398 10.9997C1.83398 5.93967 5.94065 1.83301 11.0007 1.83301C16.0607 1.83301 20.1673 5.93967 20.1673 10.9997C20.1673 16.0597 16.0607 20.1663 11.0007 20.1663C5.94065 20.1663 1.83398 16.0597 1.83398 10.9997ZM14.6673 10.9997L9.16732 6.87467V15.1247L14.6673 10.9997Z"
        fill={color}
      />
    </svg>
  );
};
