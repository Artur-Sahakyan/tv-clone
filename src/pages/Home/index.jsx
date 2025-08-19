import { TwoBlocksContainerForHome } from "../../components/TwoBlocksContainer";
import { focusEl, getElement } from "../../utils/navigation/shared";
import { FIRST_IDS, PREFIXES } from "../../constants/navigation";
import { useContext, useEffect, useRef, useState } from "react";
import { Banner } from "../../components/SectionBanner/Banner";
import { FocusContext } from "../../contexts";
import { SECTIONS } from "../../MOCK/sectionByCategorySlug";
import { CATEGORIES_SLIDER } from "../../MOCK/categories";
import { Container } from "../../components/Container";
import { Sections } from "../../components/Sections";
import { KEY_CODES } from "../../constants/keyCodes";
import { horizontalScale } from "../../utils";
import { useFocus } from "../../hooks";
import { Slider } from "./Slider";

const getBackgroundStyles = (image) => ({
  backgroundImage: `url(${image})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  height: "100vh",
  position: "relative",
  marginLeft: horizontalScale(58),
});

const getIdNumbers = (id) => {
  const splittedEls = id.split("-");
  const filteredEls = splittedEls.filter(
    (el) => el !== "section" && el !== "item"
  );

  return {
    sectionNumber: Number(filteredEls[0]),
    itemNumber: Number(filteredEls[1]),
  };
};

export const Home = () => {
  const currentSliderIndexRef = useRef(0);
  const sliderIntervalRef = useRef(null);

  const [currentSliderData, setCurrentSliderData] = useState(null);
  const [currentItemData, setCurrentItemData] = useState(null);
  const [showSlider, setShowSlider] = useState(true);

  const { id, prefix, dispatch: dispatchFocus } = useContext(FocusContext);

  useFocus(true);

  // Handle top event in last section last section
  useEffect(() => {
    function f(event) {
      const keyCode = event.keyCode || event.which;
      const isTop = keyCode === KEY_CODES.TOP;
      const { sectionNumber } = getIdNumbers(id);
      const prevSectionEl = getElement(`section-${sectionNumber - 1}-item-0`);

      if (isTop && !prevSectionEl && prefix === PREFIXES.SECTION) {
        setShowSlider(true);

        focusEl({
          el: document.getElementById(FIRST_IDS.SECTION),
          prefix: PREFIXES.SECTION,
          id: FIRST_IDS.SECTION,
          dispatchFocus,
        });
      }
    }

    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [dispatchFocus, id, prefix]);

  // When banner is active
  useEffect(() => {
    if (id && !showSlider) {
      currentSliderIndexRef.current = 0;
      clearInterval(sliderIntervalRef.current);

      const activeCard = document.getElementById(id);
      const posterData = activeCard?.getAttribute("current-data");
      if (posterData) {
        setCurrentItemData(JSON.parse(posterData));
      }
    }
  }, [id, showSlider]);

  // When slider is active
  useEffect(() => {
    if (showSlider) {
      setCurrentSliderData(CATEGORIES_SLIDER[0]);
      currentSliderIndexRef.current += 1;

      sliderIntervalRef.current = setInterval(() => {
        if (!CATEGORIES_SLIDER[currentSliderIndexRef.current]) {
          setCurrentSliderData(CATEGORIES_SLIDER[0]);
          currentSliderIndexRef.current = 1;
        } else {
          setCurrentSliderData(
            CATEGORIES_SLIDER[currentSliderIndexRef.current]
          );
          currentSliderIndexRef.current += 1;
        }
      }, 10000);
    }

    return () => clearInterval(sliderIntervalRef.current);
  }, [showSlider]);

  // Change layout
  useEffect(() => {
    if (prefix === PREFIXES.SECTION)
      if (id && id.includes("section-0")) {
        setShowSlider(true);
      } else {
        setShowSlider(false);
      }
  }, [id, prefix]);

  return (
    <div
      style={showSlider ? getBackgroundStyles(currentSliderData?.image) : {}}
      className="w-full h-full overflow-hidden"
    >
      <TwoBlocksContainerForHome
        showSlider={showSlider}
        renderFixedBlock={() => {
          if (showSlider) {
            return <Slider sliderData={currentSliderData} />;
          }

          return <Banner bannerData={currentItemData} />;
        }}
        renderMainBlock={() => (
          <Container
            className="overflow-hidden z-20"
            style={showSlider ? STILES.sliderBox : STILES.bannerBox}
          >
            <Sections sections={SECTIONS.home} startSectionIndex={1} />
          </Container>
        )}
      />
    </div>
  );
};

const STILES = {
  sliderBox: {
    marginLeft: horizontalScale(24),
    marginRight: horizontalScale(0),
  },
  bannerBox: {
    marginRight: horizontalScale(0),
  },
};
