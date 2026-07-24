import { createSlice } from "@reduxjs/toolkit";

const liveCommentSlice = createSlice({
  name: "liveComments",

  initialState: {
    comments: [],
  },

  reducers: {
    addLiveComments: (state, action) => {
      const newComments = action.payload;

      newComments.forEach((comment) => {
        const exists = state.comments.some(
          (item) => item.id === comment.id
        );

        if (!exists) {
          state.comments.unshift(comment);
        }
      });

      if (state.comments.length > 20) {
        state.comments.splice(20);
      }
    },

    clearLiveComments: (state) => {
      state.comments = [];
    },
  },
});

export const {
  addLiveComments,
  clearLiveComments,
} = liveCommentSlice.actions;

export default liveCommentSlice.reducer;