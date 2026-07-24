import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_KEY, USER_ICON } from "../utils/constants";

const SearchVideoCard = ({ video }) => {
  const { id, snippet, statistics } = video;

  const [channelIcon, setChannelIcon] = useState(USER_ICON);

  useEffect(() => {
    fetchChannelIcon();
  }, []);

  const fetchChannelIcon = async () => {
    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/channels?part=snippet&id=${snippet.channelId}&key=${API_KEY}`
      );

      const json = await response.json();

      if (json.items?.length > 0) {
        setChannelIcon(json.items[0].snippet.thumbnails.default.url);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const formatViews = (views) => {
    if (!views) return "0 views";

    const num = Number(views);

    if (num >= 1000000000) return (num / 1000000000).toFixed(1) + "B views";
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M views";
    if (num >= 1000) return (num / 1000).toFixed(1) + "K views";

    return num + " views";
  };

  const formatDate = (date) => {
    const published = new Date(date);
    const now = new Date();

    const years = now.getFullYear() - published.getFullYear();

    if (years > 0)
      return `${years} year${years > 1 ? "s" : ""} ago`;

    const months =
      (now.getFullYear() - published.getFullYear()) * 12 +
      (now.getMonth() - published.getMonth());

    if (months > 0)
      return `${months} month${months > 1 ? "s" : ""} ago`;

    const days = Math.floor(
      (now - published) / (1000 * 60 * 60 * 24)
    );

    return `${days} day${days > 1 ? "s" : ""} ago`;
  };

  return (
    <Link
      to={`/watchvideo?v=${id}`}
      className="group flex flex-col md:flex-row gap-4 mb-6 rounded-xl p-2 md:p-3 hover:bg-gray-100 transition-all duration-200"
    >
      {/* Thumbnail */}
      <img
        src={snippet.thumbnails.medium.url}
        alt={snippet.title}
        className="w-full md:w-[420px] aspect-video md:h-[236px] rounded-xl object-cover flex-shrink-0"
      />

      {/* Details */}
      <div className="flex-1 min-w-0">

        <h2 className="text-base md:text-xl font-semibold line-clamp-2 leading-6">
          {snippet.title}
        </h2>

        <p className="text-gray-600 text-xs md:text-sm mt-2">
          {formatViews(statistics?.viewCount)} •{" "}
          {formatDate(snippet.publishedAt)}
        </p>

        <div className="flex items-center mt-3 md:mt-4">

          <img
            src={channelIcon}
            alt="channel"
            className="w-9 h-9 md:w-10 md:h-10 rounded-full"
          />

          <p className="ml-3 text-sm md:text-base text-gray-700 font-medium truncate">
            {snippet.channelTitle}
          </p>

        </div>

        <p className="hidden md:block text-gray-600 mt-4">
  {snippet.description.length > 180
    ? snippet.description.slice(0, 180) + "..."
    : snippet.description}
</p>
      </div>
    </Link>
  );
};

export default SearchVideoCard;