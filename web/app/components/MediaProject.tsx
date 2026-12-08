import React from "react";
import { ProjectCardData } from "../sanity-api/types";
import Figure from "./ui/Figure";
import { useInView } from "react-intersection-observer";
import MuxPlayer from "./ui/mux-player/";

type Props = {
  // card (projects page) or home item: only the cover fields are needed
  input: Pick<ProjectCardData, "_id" | "title" | "imageCover" | "videoCover">;
  playerWithControls?: boolean;
  /** above the fold (LCP) */
  priority?: boolean;
};

const MediaProject = ({
  input,
  playerWithControls = false,
  priority = false,
}: Props) => {
  const hasVideo = input.videoCover && input.videoCover?.asset?.playbackId;
  const { ref, inView } = useInView({
    /* Optional options */
    threshold: 0,
  });

  const _aspectRatioResolver = (aspectRatio: string) => {
    if (!aspectRatio) return "";
    const parts = aspectRatio.split(":");
    const [width, height] = parts.map((part) => parseInt(part));
    console.log(width, height);
    return width > height ? "is-landscape" : "is-portrait";
  };

  return (
    <div className='media-project' ref={ref}>
      {!hasVideo && input.imageCover && (
        <Figure asset={input.imageCover?.asset} alt={input?.title} />
      )}
      {hasVideo && input.videoCover?.asset?.playbackId && (
        <>
          {/* <pre>{JSON.stringify(input.videoCover.asset.data, null, 2)}</pre> */}
          <MuxPlayer
            // remount when the project changes (home hover)
            key={input._id}
            playbackId={input.videoCover?.asset?.playbackId}
            title={input.title || undefined}
            aspectRatio={input.videoCover.asset.data?.aspect_ratio}
            priority={priority}
            background={!playerWithControls}
            autoPlay
            loop
            canPlay={inView}
            className={_aspectRatioResolver(
              input.videoCover.asset.data?.aspect_ratio || "",
            )}
          />
        </>
      )}
    </div>
  );
};

export default MediaProject;
