import { useSearchParams } from "react-router-dom";
import { Player } from "./Player";

export const Video = () => {
  const [searchParams] = useSearchParams();

  const videoUrl = searchParams.get("url");

  if (!videoUrl) {
    return null;
  }

  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <Player src={videoUrl} />
    </div>
  );
};
