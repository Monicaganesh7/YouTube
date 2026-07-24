import React from "react";
import ButtonList from "./ButtonList";
import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";

const MainContainer = () => {
  const isShow = useSelector((store) => store.sideBar.isShow);

  return (
    <main
      className={`flex-1 overflow-x-hidden transition-all duration-300 ${
        isShow ? "md:ml-60" : ""
      }`}
    >
      <ButtonList />
      <Outlet />
    </main>
  );
};

export default MainContainer;