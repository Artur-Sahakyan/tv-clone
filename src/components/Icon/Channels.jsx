import { horizontalScale } from "../../utils/deviceScale";

export const Channels = ({ width = 24, height = 24, color = "#C4C7C5" }) => {
  return (
    <svg
      width={horizontalScale(width)}
      height={horizontalScale(height)}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1 9.92308C1 6.65951 1 5.02772 1.96655 4.01386C2.9331 3 4.48873 3 7.6 3H16.4C19.5113 3 21.0669 3 22.0335 4.01386C23 5.02772 23 6.65951 23 9.92308V11.0769C23 14.3405 23 15.9723 22.0335 16.9861C21.0669 18 19.5113 18 16.4 18H7.6C4.48873 18 2.9331 18 1.96655 16.9861C1 15.9723 1 14.3405 1 11.0769V9.92308Z"
        stroke={color}
        strokeWidth="1.5"
      />
      <path
        d="M11.0837 8.15001H10.2611V14H8.82259V8.15001H8V7H11.0837V8.15001ZM15.1082 14H12.9038L12.0129 7.00073H13.5206L13.9598 12.7508H14.1065L14.5607 7.00073H16L15.1091 14H15.1082Z"
        fill={color}
      />
      <path
        d="M12.2 21V18M12.2 21H17M12.2 21H8"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};
