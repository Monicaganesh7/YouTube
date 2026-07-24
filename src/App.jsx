import React from "react";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Body from "./components/Body";
import MainContainer from "./components/MainContainer";
import WatchVideo from "./components/WatchVideo";
import VideoContainer from "./components/VideoContainer";
import SearchResults from "./components/SearchResults";


const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Body />,
    children: [
      {
        element: <MainContainer />,
        children: [
          {
            index: true,
            element: <VideoContainer />,
          },
          {
            path: "watchvideo",
            element: <WatchVideo />,
          },
          {
            path:"results",
            element:<SearchResults/>
          },
        ],
      },
    ],
  },
]);

function App() {
  return (
    <Provider store={appStore}>
      <RouterProvider router={appRouter} />
    </Provider>
  );
}

export default App;