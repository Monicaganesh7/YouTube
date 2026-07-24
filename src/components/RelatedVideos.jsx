import React, { useEffect, useState } from "react";
import { API_KEY } from "../utils/constants";
import RelatedVideoCard from "./RelatedVideoCard";

const RelatedVideos = ({ videoId }) => {
  const [relatedVideos, setRelatedVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (videoId) {
      fetchRelatedVideos();
      window.scrollTo(0, 0);
    }
  }, [videoId]);

  const fetchRelatedVideos = async () => {
    try {
      setLoading(true);

      // Get current video's title
      const videoResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${videoId}&key=${API_KEY}`
      );

      const videoJson = await videoResponse.json();

      if (!videoJson.items?.length) {
        setRelatedVideos([]);
        return;
      }

      const title = videoJson.items[0].snippet.title;

      // Search using title
      const searchResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(
          title
        )}&type=video&maxResults=20&key=${API_KEY}`
      );

      const searchJson = await searchResponse.json();

      if (!searchJson.items?.length) {
        setRelatedVideos([]);
        return;
      }

      // Fetch statistics
      const ids = searchJson.items
        .map((video) => video.id.videoId)
        .filter(Boolean)
        .join(",");

      const statsResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${ids}&key=${API_KEY}`
      );

      const statsJson = await statsResponse.json();

      setRelatedVideos(statsJson.items || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="w-full xl:w-[380px]">
        <div className="sticky top-20">
          <h2 className="text-lg font-bold mb-4">
            Related Videos
          </h2>

          <div className="space-y-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse flex gap-3"
              >
                <div className="w-40 h-24 bg-gray-200 rounded-xl"></div>

                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full xl:w-[380px]">

      <div className="xl:sticky xl:top-20">

        <h2 className="text-xl font-bold mb-5">
          Related Videos
        </h2>

        {relatedVideos.length === 0 ? (
          <div className="bg-gray-100 rounded-xl p-6 text-center text-gray-600">
            No related videos found.
          </div>
        ) : (
          <div className="space-y-3">
            {relatedVideos
              .filter((video) => video.id !== videoId)
              .map((video) => (
                <RelatedVideoCard
                  key={video.id}
                  info={video}
                />
              ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default RelatedVideos;