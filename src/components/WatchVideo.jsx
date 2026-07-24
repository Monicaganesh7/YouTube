import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { API_KEY } from "../utils/constants";
import Comments from "./Comments";
import LiveComments from "./LiveComments";
import RelatedVideos from "./RelatedVideos";

const WatchVideo = () => {
  const [searchParams] = useSearchParams();

  const videoId = searchParams.get("v");

  const [isLive, setIsLive] = useState(false);
  const [liveChatId, setLiveChatId] = useState("");

  useEffect(() => {
    if (videoId) {
      fetchVideoDetails();
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [videoId]);

  const fetchVideoDetails = async () => {
    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=liveStreamingDetails&id=${videoId}&key=${API_KEY}`
      );

      const json = await response.json();

      const details = json.items?.[0]?.liveStreamingDetails;

      if (details?.activeLiveChatId) {
        setIsLive(true);
        setLiveChatId(details.activeLiveChatId);
      } else {
        setIsLive(false);
        setLiveChatId("");
      }
    } catch (error) {
      console.log(error);
    }
  };

  if (!videoId) {
    return (
      <div className="flex items-center justify-center h-[70vh] text-xl font-semibold">
        Invalid Video ID
      </div>
    );
  }

  return (
    <div className="mt-14 md:ml-60 px-3 sm:px-5 lg:px-6 py-5">
      <div className="flex flex-col xl:flex-row gap-8">

        {/* Left Section */}
        <div className="flex-1">

          <div className="overflow-hidden rounded-2xl shadow-sm bg-black">
            <iframe
              className="w-full aspect-video"
              src={`https://www.youtube.com/embed/${videoId}`}
              title="YouTube player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>

          <div className="mt-6">
            {isLive ? (
              <LiveComments liveChatId={liveChatId} />
            ) : (
              <Comments videoId={videoId} />
            )}
          </div>

        </div>

        {/* Right Section */}
        <div className="w-full xl:w-[380px] shrink-0">
          <RelatedVideos videoId={videoId} />
        </div>

      </div>
    </div>
  );
};

export default WatchVideo;