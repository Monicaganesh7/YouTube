import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ChannelIcon from "./ChannelIcon";
import useApiData from "../hooks/useApiData";

const VideoContainer = () => {
  const videos = useSelector((store) => store.videoData.videoData);

  const selectedCategory = useSelector(
    (store) => store.category.selectedCategory
  );

const isShow = useSelector((store) => store.sideBar.isShow);

  useApiData(selectedCategory);

  if (!videos) {
    return (
      <div className="flex justify-center items-center h-[70vh] text-xl font-semibold">
        Loading...
      </div>
    );
  }

  const formatViews = (views) => {
    if (!views) return "";

    const num = Number(views);

    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M views";
    }

    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K views";
    }

    return num + " views";
  };

  return (
  
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4 sm:px-6 lg:px-8 py-6 mt-14">

      {videos.map((video) => {
        const { snippet, statistics, liveStreamingDetails } = video;

        const videoId =
          typeof video.id === "object" ? video.id.videoId : video.id;

        const isLive =
          !!liveStreamingDetails?.actualStartTime ||
          snippet?.liveBroadcastContent === "live";

        return (
          <Link
            key={videoId}
            to={`/watchvideo?v=${videoId}`}
            className="group"
          >
            <div className="relative overflow-hidden rounded-xl">
              <img
                src={snippet?.thumbnails?.high?.url}
                alt={snippet?.title}
                className="w-full aspect-video object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
              />

              {isLive && (
                <div className="absolute bottom-3 left-3 bg-red-600 text-white text-xs px-2 py-1 rounded font-semibold">
                  🔴 LIVE
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-3">
              <ChannelIcon
                channelId={snippet?.channelId}
                channelTitle={snippet?.channelTitle}
              />

              <div>
                <h3 className="font-semibold text-sm leading-5 line-clamp-2">
                  {snippet?.title}
                </h3>

                <p className="text-gray-600 text-sm mt-1">
                  {snippet?.channelTitle}
                </p>

                {isLive ? (
                  <p className="text-red-600 text-sm font-semibold mt-1">
                    LIVE NOW
                  </p>
                ) : (
                  <p className="text-gray-600 text-sm">
                    {formatViews(statistics?.viewCount)}
                  </p>
                )}
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default VideoContainer;