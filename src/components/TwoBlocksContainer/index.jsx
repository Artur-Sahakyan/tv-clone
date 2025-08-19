import { useEffect, useState } from "react";
import { verticalScale, verticalScaleNumber } from "../../utils";

export const TwoBlocksContainer = ({
  renderFixedBlock,
  renderMainBlock,
  num = 36,
}) => {
  const [fixedHeight, setFixedHeight] = useState(0);
  const fixedBlock = document.getElementById("fixedBlock");
  const fixedBlockHeight = fixedBlock?.offsetHeight || null;

  useEffect(() => {
    if (fixedBlockHeight) {
      setFixedHeight(fixedBlockHeight + verticalScaleNumber(num));
    }
  }, [fixedBlockHeight, num]);

  return (
    <div className="w-full relative overflow-hidden">
      <div id="fixedBlock" className="overflow-x-hidden">
        {renderFixedBlock()}
      </div>
      <div
        style={{
          height: `calc(100vh - ${fixedHeight}px)`,
        }}
        className="overflow-y-hidden"
        onScroll={(e) => e.preventDefault()}
      >
        {renderMainBlock()}
      </div>
    </div>
  );
};

export const TwoBlocksContainerForHome = ({
  renderFixedBlock,
  renderMainBlock,
  showSlider,
}) => {
  return (
    <div className="w-full relative overflow-hidden flex flex-col max-h-screen">
      <div
        id="fixedBlock"
        className="overflow-x-hidden"
        style={{
          minHeight: showSlider ? verticalScale(400) : verticalScale(280),
        }}
      >
        {renderFixedBlock()}
      </div>
      <div
        className="overflow-y-hidden flex-auto"
        onScroll={(e) => e.preventDefault()}
      >
        {renderMainBlock()}
      </div>
    </div>
  );
};
