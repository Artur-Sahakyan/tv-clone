import { TEXT_TYPES } from "../../constants/textTypes";
import { horizontalScale } from "../../utils";
import { Text } from "../Text";

const Avatar = ({ width = 32, height = 32, isNavbarFocused }) => {
  return (
    <div className="flex items-center">
      <img
        style={{
          marginLeft: horizontalScale(12),
          marginRight: horizontalScale(12),
          minWidth: horizontalScale(width),
          maxWidth: horizontalScale(width),
          width: horizontalScale(width),
          height: horizontalScale(height),
          minHeight: horizontalScale(height),
          maxHeight: horizontalScale(height),
        }}
        className="rounded-full"
        src="/images/avatar.jpg"
        alt="logo"
      />

      {isNavbarFocused && (
        <Text
          type={TEXT_TYPES.TITLE_NORMAL}
          className="text-[#c4c7c5de] group-focus:text-[#131314]"
        >
          Artur
        </Text>
      )}
    </div>
  );
};

export default Avatar;
