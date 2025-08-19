import { ITEMS_BY_SECTION_SLUG } from "../../../MOCK/itemsBySectionSlug";
import { FIRST_IDS, PREFIXES } from "../../../constants/navigation";
import { useSearchParams } from "react-router-dom";
import { Container } from "../../../components/Container";
import { useFocusFirstElement } from "../../../hooks";
import { horizontalScale } from "../../../utils";
import { Main } from "./Main";

export const SingleVOD = () => {
  const [searchParams] = useSearchParams();

  const contentTypeInUrl = searchParams.get("time");
  const slug = searchParams.get("slug");
  const data = ITEMS_BY_SECTION_SLUG.performance.find(
    (item) => item.slug === slug
  );

  useFocusFirstElement({
    prefix: PREFIXES.SECTION,
    id: FIRST_IDS.SECTION,
    condition: true,
  });

  console.log("data --> ", data);

  return (
    <Container className="w-full h-full overflow-hidden" style={STILES.main}>
      <Main contentTypeInUrl={contentTypeInUrl} data={data} />
    </Container>
  );
};

const STILES = {
  main: {
    marginRight: horizontalScale(0),
    marginLeft: horizontalScale(58),
    height: "100vh",
  },
};
