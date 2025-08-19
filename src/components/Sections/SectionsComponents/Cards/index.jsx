import { ITEMS_BY_SECTION_SLUG } from "../../../../MOCK/itemsBySectionSlug";
import { FIRST_IDS, PREFIXES } from "../../../../constants/navigation";
import { horizontalScale, verticalScale } from "../../../../utils";
import { TEXT_TYPES } from "../../../../constants/textTypes";
import { useFocusFirstElement } from "../../../../hooks";
import { HorizontalList } from "../../../HorizontalList";
import { useEffect, useState } from "react";
import { Text } from "../../../Text";
import { Card } from "./Card";

const getLastSectionStyles = (isLastSection) => {
  if (isLastSection) {
    return STYLES.lastSection;
  }
  return {};
};

export const Cards = ({ section, sectionIndex, isLastSection }) => {
  const [data, setData] = useState(null);

  useFocusFirstElement({
    prefix: PREFIXES.SECTION,
    id: FIRST_IDS.SECTION,
    condition: focus,
  });

  // Fetch sections Data
  useEffect(() => {
    setData(ITEMS_BY_SECTION_SLUG[section.slug]);
  }, [setData, section.slug]);

  if (!data?.length) {
    return null;
  }

  return (
    <div
      style={{ ...STYLES.section, ...getLastSectionStyles(isLastSection) }}
      id={`focus-section-${sectionIndex}`}
    >
      <Text type={TEXT_TYPES.TITLE_MEDIUM} style={STYLES.title}>
        {section.title}
      </Text>

      <HorizontalList>
        {data?.map((item, itemIndex) => (
          <Card
            key={`section-${sectionIndex}-item-${itemIndex}`}
            id={`section-${sectionIndex}-item-${itemIndex}`}
            current-data={JSON.stringify(item)}
            wrapperStyles={STYLES.cardWrapper}
            src={item?.smart_tv_image}
            item={item}
          />
        ))}
      </HorizontalList>
    </div>
  );
};

const STYLES = {
  section: {
    marginBottom: verticalScale(8),
  },
  title: {
    marginBottom: verticalScale(4),
  },
  cardWrapper: {
    marginRight: horizontalScale(6),
  },
  lastSection: {
    paddingBottom: verticalScale(60),
  },
};
