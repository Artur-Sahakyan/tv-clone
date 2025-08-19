import { SingleVOD } from "../pages/Single/SingleVOD";
import { Route, Routes } from "react-router-dom";
import { PATHS } from "../constants/paths";
import { Search } from "../pages/Search";
import { Video } from "../pages/Video";
import { Home } from "../pages/Home";

export const Router = () => {
  return (
    <Routes>
      <Route path={PATHS.SINGLE_VOD} element={<SingleVOD />} />
      <Route path={PATHS.SEARCH} element={<Search />} />
      <Route path={PATHS.VIDEO} element={<Video />} />
      <Route path={"/:category"} element={<Home />} />
      <Route path="/" element={<Home />} />
    </Routes>
  );
};
