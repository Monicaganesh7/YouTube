import React, { useEffect, useState } from "react";
import { API_KEY, USER_ICON } from "../utils/constants";

const ChannelIcon = ({ channelId, channelTitle }) => {
  const [channelImage, setChannelImage] = useState(null);

  useEffect(() => {
    if (channelId) {
      fetchChannel();
    }
  }, [channelId]);

  const fetchChannel = async () => {
    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/channels?part=snippet&id=${channelId}&key=${API_KEY}`
      );

      const json = await response.json();

      setChannelImage(
        json.items?.[0]?.snippet?.thumbnails?.high?.url || USER_ICON
      );
    } catch (error) {
      console.log(error);
      setChannelImage(USER_ICON);
    }
  };

  return (
    <img
      src={channelImage || USER_ICON}
      alt={channelTitle}
      className="w-10 h-10 rounded-full object-cover shrink-0"
    />
  );
};

export default ChannelIcon;