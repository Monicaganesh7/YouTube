import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_KEY } from "../utils/constants";
import { addYouTubeVideo } from "../utils/videoSlice";

const useApiData = (query = "") => {
  const dispatch = useDispatch();

  useEffect(() => {
    fetchVideos();
  }, [query]);

  const fetchVideos = async () => {
    try {
      let url = "";

      if (query === "") {
        url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,liveStreamingDetails&chart=mostPopular&regionCode=IN&maxResults=50&key=${API_KEY}`;
      } else if (query.toLowerCase() === "live") {
        url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=live&type=video&maxResults=25&key=${API_KEY}`;
      } else {
        url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodeURIComponent(
          query
        )}&maxResults=25&key=${API_KEY}`;
      }

      const response = await fetch(url);
      const json = await response.json();

      if (query !== "") {
        const ids = json.items
          ?.map((item) => item.id.videoId)
          .filter(Boolean)
          .join(",");

        if (!ids) {
          dispatch(addYouTubeVideo([]));
          return;
        }

        const details = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,liveStreamingDetails&id=${ids}&key=${API_KEY}`
        );

        const detailJson = await details.json();

        dispatch(addYouTubeVideo(detailJson.items || []));
      } else {
        dispatch(addYouTubeVideo(json.items || []));
      }
    } catch (error) {
      console.log(error);
    }
  };
};

export default useApiData;