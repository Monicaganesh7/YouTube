import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { API_KEY } from "../utils/constants";
import SearchVideoCard from "./SearchVideoCard";

const SearchResults = () => {
  const [searchParams] = useSearchParams();

  const query = searchParams.get("search_query");

  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!query) {
      setLoading(false);
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    fetchSearchResults();
  }, [query]);

  const fetchSearchResults = async () => {
    try {
      setLoading(true);

      const searchResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(
          query
        )}&type=video&maxResults=20&key=${API_KEY}`
      );

      const searchJson = await searchResponse.json();

      if (!searchJson.items?.length) {
        setVideos([]);
        return;
      }

      const ids = searchJson.items
        .map((video) => video.id.videoId)
        .filter(Boolean)
        .join(",");

      const videoResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${ids}&key=${API_KEY}`
      );

      const videoJson = await videoResponse.json();

      setVideos(videoJson.items || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="mt-20 px-4 sm:px-6 lg:px-8">
        <div className="space-y-6 animate-pulse">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="flex gap-4">
              <div className="w-72 h-40 bg-gray-200 rounded-xl"></div>

              <div className="flex-1 space-y-3">
                <div className="h-5 bg-gray-200 rounded w-3/4"></div>

                <div className="h-4 bg-gray-200 rounded w-1/2"></div>

                <div className="h-4 bg-gray-200 rounded w-full"></div>

                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-14 px-4 sm:px-6 lg:px-8 py-6">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-xl sm:text-2xl font-bold mb-8">
          Search Results for{" "}
          <span className="text-red-600">
            "{query}"
          </span>
        </h2>

        {videos.length === 0 ? (
          <div className="bg-gray-100 rounded-2xl p-10 text-center">
            <h3 className="text-xl font-semibold">
              No videos found
            </h3>

            <p className="text-gray-500 mt-2">
              Try searching for something else.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {videos.map((video) => (
              <SearchVideoCard
                key={video.id}
                video={video}
              />
            ))}
          </div>
        )}

      </div>

    </div>
  );
};

export default SearchResults;