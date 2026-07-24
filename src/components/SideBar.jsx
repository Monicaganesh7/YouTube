import React from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import {
  MdHomeFilled,
  MdTrendingUp,
  MdMusicNote,
  MdSportsEsports,
  MdNewspaper,
  MdMovie,
  MdLiveTv,
  MdSchool,
  MdSettings,
  MdFeedback,
} from "react-icons/md";

import { FaTrophy } from "react-icons/fa";
import { BiHelpCircle } from "react-icons/bi";

const Sidebar = () => {
  const isShow = useSelector((store) => store.sideBar.isShow);

  const navigate = useNavigate();
  const location = useLocation();

  if (!isShow) return null;

  const menuItems = [
    {
      title: "Main",
      items: [
        {
          name: "Home",
          icon: <MdHomeFilled size={24} />,
          path: "/",
        },
      ],
    },

    {
      title: "Explore",
      items: [
        {
          name: "Trending",
          icon: <MdTrendingUp size={24} />,
          query: "Trending",
        },
        {
          name: "Music",
          icon: <MdMusicNote size={24} />,
          query: "Music",
        },
        {
          name: "Gaming",
          icon: <MdSportsEsports size={24} />,
          query: "Gaming",
        },
        {
          name: "News",
          icon: <MdNewspaper size={24} />,
          query: "News",
        },
        {
          name: "Sports",
          icon: <FaTrophy size={20} />,
          query: "Sports",
        },
        {
          name: "Movies",
          icon: <MdMovie size={24} />,
          query: "Movies",
        },
        {
          name: "Live",
          icon: <MdLiveTv size={24} />,
          query: "Live",
        },
        {
          name: "Learning",
          icon: <MdSchool size={24} />,
          query: "Programming",
        },
      ],
    },

    {
      title: "More",
      items: [
        {
          name: "Settings",
          icon: <MdSettings size={24} />,
          action: () => alert("Settings coming soon!"),
        },
        {
          name: "Help",
          icon: <BiHelpCircle size={24} />,
          action: () => alert("Help coming soon!"),
        },
        {
          name: "Feedback",
          icon: <MdFeedback size={24} />,
          action: () => alert("Thanks for your feedback ❤️"),
        },
      ],
    },
  ];

  const handleClick = (item) => {
    if (item.path) {
      navigate(item.path);
      return;
    }

    if (item.query) {
      navigate(
        `/results?search_query=${encodeURIComponent(item.query)}`
      );
      return;
    }

    if (item.action) {
      item.action();
    }
  };

  return (
    <aside className="hidden md:block fixed top-14 left-0 w-60 h-[calc(100vh-56px)] overflow-y-auto bg-white border-r border-gray-200 py-3">
      {menuItems.map((section) => (
        <div
          key={section.title}
          className="border-b last:border-none pb-3 mb-3"
        >
          <h2 className="px-6 mb-2 text-sm font-semibold text-gray-600 uppercase tracking-wide">
            {section.title}
          </h2>

          {section.items.map((item) => {
            const active =
              item.path
                ? location.pathname === item.path
                : location.search.includes(item.query || "");

            return (
              <button
                key={item.name}
                onClick={() => handleClick(item)}
                className={`w-full flex items-center gap-6 px-6 py-3 transition rounded-xl mx-2
                                      ${
                    active
                      ? "bg-gray-100 font-semibold"
                      : "hover:bg-gray-100"
                  }`}
              >
                <span className="text-gray-800">
                  {item.icon}
                </span>

                <span className="text-[15px]">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      ))}
    </aside>
  );
};

export default Sidebar;