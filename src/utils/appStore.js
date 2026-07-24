import { configureStore } from "@reduxjs/toolkit";
import sideBarSlice from "./sideBarSlice";
import videoSlice from "./videoSlice";
import searchSlice from "./searchSlice";
import commentSlice from "./commentSlice";
import categorySlice from "./categorySlice";

import liveCommentSlice from "./liveCommentSlice";

const appStore = configureStore({
  reducer: {
    sideBar: sideBarSlice,
    videoData: videoSlice,
    searchData: searchSlice,
    commentData: commentSlice,
    liveComments: liveCommentSlice,
    category: categorySlice,
  },
});

export default appStore;
