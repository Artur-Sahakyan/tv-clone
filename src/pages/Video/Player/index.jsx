import { useEffect, useRef } from "react";
import Hls from "hls.js";

export const Player = ({ src }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    let hls;

    if (Hls.isSupported()) {
      hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video
          .play()
          .catch(() =>
            console.error("User interaction may be needed to play the video.")
          );
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
      video.addEventListener("loadedmetadata", () => {
        video
          .play()
          .catch(() =>
            console.error("User interaction may be needed to play the video.")
          );
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      id="video-player"
      controls
      autoPlay
      style={{ width: "100%", height: "100vh", backgroundColor: "black" }}
    />
  );
};
