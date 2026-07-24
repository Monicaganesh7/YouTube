import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name: "search",
    initialState: {
        searchText: "",
        searchResults: null,
        youTubeSearchResults: null,
    },
    reducers: {
        setSearchText: (state, action) => {
            state.searchText = action.payload;
        },

        setSearchResults: (state, action) => {
            state.searchResults = action.payload;
        },

        addYouTubeSearchResults: (state, action) => {
            state.youTubeSearchResults = action.payload;
        },
    },
});

export const { setSearchText, setSearchResults, addYouTubeSearchResults } = searchSlice.actions;

export default searchSlice.reducer;