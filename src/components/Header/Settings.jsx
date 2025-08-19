import { TEXT_TYPES } from "../../constants/textTypes";
import { horizontalScale, verticalScale } from "../../utils";
import { Text } from "../Text";

const HelpText = () => {
  return (
    <div className="group">
      <Text
        type={TEXT_TYPES.LABEL_SMALL}
        style={{ ...STYLES.text }}
        className="text-[#c4c7c57c] group-focus:text-[#131314]"
      >
        LANGUAGE
      </Text>
      <Text
        type={TEXT_TYPES.LABEL_SMALL}
        style={{ ...STYLES.text }}
        className="text-[#c4c7c57c] group-focus:text-[#131314]"
      >
        GET HELP
      </Text>
      <Text
        type={TEXT_TYPES.LABEL_SMALL}
        style={{ ...STYLES.text }}
        className="text-[#c4c7c57c] group-focus:text-[#131314]"
      >
        EXIT
      </Text>
    </div>
  );
};

export default HelpText;

const STYLES = {
  text: {
    marginBottom: verticalScale(2),
    marginLeft: horizontalScale(12),
    marginRight: horizontalScale(40),
  },
};
