import { createSlice } from "@reduxjs/toolkit";

const commentSlice = createSlice({
    name: "comment",
    initialState: {
        commentData: null,

    },
    reducers: {
        addCommentData: (state, action) => {
            state.commentData = action.payload;
        },
    }
});

export const { addCommentData  } = commentSlice.actions;

export default commentSlice.reducer;