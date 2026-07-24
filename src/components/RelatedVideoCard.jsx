import React from "react";
import { Link } from "react-router-dom";

const RelatedVideoCard = ({ info }) => {
  if (!info) return null;

  const { id, snippet, statistics } = info;

  const formatViews = (views) => {
    if (!views) return "0 views";

    const num = Number(views);

    if (num >= 1000000000)
      return (num / 1000000000).toFixed(1) + "B views";

    if (num >= 1000000)
      return (num / 1000000).toFixed(1) + "M views";

    if (num >= 1000)
      return (num / 1000).toFixed(1) + "K views";

    return num + " views";
  };

  return (
    <Link
      to={`/watchvideo?v=${id}`}
      className="group flex gap-3 rounded-xl p-2 hover:bg-gray-100 transition-all duration-200"
    >
      {/* Thumbnail */}
      <div className="relative flex-shrink-0 overflow-hidden rounded-xl">
        <img
          src={snippet?.thumbnails?.medium?.url}
          alt={snippet?.title}
          className="w-40 sm:w-44 aspect-video object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">

        <h3 className="text-sm font-semibold leading-5 line-clamp-2 group-hover:text-black">
          {snippet?.title}
        </h3>

        <p className="mt-2 text-sm text-gray-600 truncate">
          {snippet?.channelTitle}
        </p>

        <p className="text-xs text-gray-500 mt-1">
          {formatViews(statistics?.viewCount)}
        </p>

      </div>
    </Link>
  );
};

export default RelatedVideoCard;
