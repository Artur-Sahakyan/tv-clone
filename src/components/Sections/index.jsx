import { Body } from "./Body";

export const Sections = ({ startSectionIndex = 0, sections }) => {
  if (!sections || !sections?.length) {
    return null;
  }

  return (
    <div>
      {sections.map((section, sectionIndex) => {
        const isLastSection = sectionIndex === sections.length - 1;

        return (
          <div key={sectionIndex}>
            <Body
              sectionIndex={String(sectionIndex + startSectionIndex)}
              isLastSection={isLastSection}
              section={section}
            />
          </div>
        );
      })}
    </div>
  );
};
