import { SECTION_TYPES } from "../../constants/sectionTypes";
import { Cards } from "./SectionsComponents/Cards";

export const Body = ({ isLastSection, sectionIndex, section }) => {
  switch (section.type) {
    case SECTION_TYPES.VIDEO:
      return (
        <Cards
          section={section}
          sectionIndex={sectionIndex}
          isLastSection={isLastSection}
        />
      );

    default:
      return null;
  }
};
