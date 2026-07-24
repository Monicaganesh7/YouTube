import { useDispatch } from "react-redux";
import { API_KEY } from "../utils/constants";
import { addYouTubeSearchResults } from "../utils/searchSlice";

function useSearchResults() {
    const dispatch = useDispatch();

    const fetchSearchResults = async (query) => {
        if (!query.trim()) return;

        const data = await fetch(
            `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${query}&maxResults=10&key=${API_KEY}`
        );

        const json = await data.json();

        dispatch(addYouTubeSearchResults(json.items));
    };

    return fetchSearchResults;
}

export default useSearchResults;