import { createSlice } from "@reduxjs/toolkit";

const videoSlice = createSlice({
  name: "Video",

  initialState: {
    videoData: [],
  },

  reducers: {
    addYouTubeVideo: (state, action) => {
      state.videoData = action.payload;
    },

    clearVideos: (state) => {
      state.videoData = [];
    },
  },
});

export const {
  addYouTubeVideo,
  clearVideos,
} = videoSlice.actions;

export default videoSlice.reducer;