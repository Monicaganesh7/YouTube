import React, { useEffect, useRef, useState } from "react";
import {
  YOUTUBE_LOGO,
  HAMBURGER_ICON,
  SEARCH_ICON,
  MICROPHONE_ICON,
  PLUS_ICON,
  BELL_ICON,
  USER_ICON,
  YOUTUBE_SEARCH_API,
} from "../utils/constants";

import useSearchResults from "../hooks/useSearchResults";

import { useDispatch, useSelector } from "react-redux";
import { setIsShow } from "../utils/sideBarSlice";
import {
  setSearchText,
  setSearchResults,
} from "../utils/searchSlice";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchText = useSelector(
    (store) => store.searchData.searchText
  );

  const searchResults = useSelector(
    (store) => store.searchData.searchResults
  );

  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);

  const searchRef = useRef(null);
  const mobileInputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      getSearchSuggestion();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchText]);

  useEffect(() => {
    if (mobileSearch) {
      mobileInputRef.current?.focus();
    }
  }, [mobileSearch]);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);

    return () =>
      document.removeEventListener("click", handleOutsideClick);
  }, []);

  const getSearchSuggestion = async () => {
    if (!searchText.trim()) {
      dispatch(setSearchResults([]));
      return;
    }

    try {
      const data = await fetch(YOUTUBE_SEARCH_API + searchText);
      const json = await data.json();

      dispatch(setSearchResults(json[1]));
    } catch (err) {
      console.log(err);
    }
  };

  useSearchResults();

  const handleSearchClick = () => {
    if (!searchText.trim()) return;

    setShowSuggestions(false);
    setMobileSearch(false);

    navigate(
      `/results?search_query=${encodeURIComponent(searchText)}`
    );
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-14 bg-white border-b border-gray-200 z-50 flex items-center justify-between px-4">

<div
  className={`flex items-center gap-4 w-56 ${
    mobileSearch ? "hidden md:flex" : ""
  }`}
>
  {/* Mobile Hamburger */}
  <button
    onClick={() => dispatch(setIsShow())}
    className="md:hidden p-2 rounded-full hover:bg-gray-100"
  >
    <img
      src={HAMBURGER_ICON}
      alt="menu"
      className="w-6 h-6"
    />
  </button>

  {/* Desktop Hamburger */}
  <button
    onClick={() => dispatch(setIsShow())}
    className="hidden md:block p-2 rounded-full hover:bg-gray-100"
  >
    <img
      src={HAMBURGER_ICON}
      alt="menu"
      className="w-6 h-6"
    />
  </button>

  <img
    src={YOUTUBE_LOGO}
    alt="youtube"
    className="w-28 cursor-pointer"
  />
</div>

      <div className="hidden md:flex flex-1 justify-center items-center px-6">
        <div
          ref={searchRef}
          className="relative w-full max-w-2xl"
        >
          <div className="flex">
            <input
              type="text"
              placeholder="Search"
              value={searchText}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) =>
                dispatch(setSearchText(e.target.value))
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearchClick();
                }
              }}
              className="w-full border border-gray-300 rounded-l-full px-4 py-2 outline-none focus:border-blue-500"
            />

            <button
              onClick={handleSearchClick}
              className="px-6 border border-l-0 border-gray-300 rounded-r-full bg-gray-100 hover:bg-gray-200"
            >
              <img
                src={SEARCH_ICON}
                alt="search"
                className="w-5 h-5"
              />
            </button>
          </div>

          {showSuggestions &&
            searchText.trim() !== "" &&
            searchResults.length > 0 && (
              <div className="absolute left-0 top-14 w-full bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50 max-h-80 overflow-y-auto">

                {searchResults.map((result, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      dispatch(setSearchText(result));
                      setShowSuggestions(false);

                      navigate(
                        `/results?search_query=${encodeURIComponent(
                          result
                        )}`
                      );
                    }}
                    className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 cursor-pointer transition"
                  >
                    <img
                      src={SEARCH_ICON}
                      alt=""
                      className="w-4 h-4 opacity-70"
                    />

                    <p className="text-sm">
                      {result}
                    </p>
                  </div>
                ))}
              </div>
            )}
        </div>

        <button className="ml-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200">
          <img
            src={MICROPHONE_ICON}
            alt="mic"
            className="w-6 h-6"
          />
        </button>
      </div>
      <div className="hidden md:flex items-center justify-end gap-3 w-56">
        <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 rounded-full px-4 py-2">
          <img
            src={PLUS_ICON}
            alt="create"
            className="w-5 h-5"
          />
          <span>Create</span>
        </button>

        <button className="p-2 rounded-full hover:bg-gray-100">
          <img
            src={BELL_ICON}
            alt="bell"
            className="w-6 h-6"
          />
        </button>

        <button className="p-1 rounded-full">
          <img
            src={USER_ICON}
            alt="user"
            className="w-8 h-8 rounded-full"
          />
        </button>
      </div>

      {/* Mobile Right Section */}
      <div className="md:hidden flex items-center">
        {!mobileSearch ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileSearch(true)}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <img
                src={SEARCH_ICON}
                alt="search"
                className="w-6 h-6"
              />
            </button>

            <button className="p-2 rounded-full hover:bg-gray-100">
              <img
                src={BELL_ICON}
                alt="bell"
                className="w-6 h-6"
              />
            </button>
          </div>
        ) : null}
      </div>
    </header >

      {/* Mobile Search Overlay */ }
  {
    mobileSearch && (
      <div className="fixed top-0 left-0 right-0 h-14 bg-white z-[60] border-b flex items-center px-3 gap-3 md:hidden">

        <button
          onClick={() => {
            setMobileSearch(false);
            setShowSuggestions(false);
          }}
          className="text-2xl font-light"
        >
          ←
        </button>

        <div
          ref={searchRef}
          className="relative flex-1"
        >
          <input
            ref={mobileInputRef}
            type="text"
            placeholder="Search"
            value={searchText}
            onFocus={() => setShowSuggestions(true)}
            onChange={(e) =>
              dispatch(setSearchText(e.target.value))
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearchClick();
              }
            }}
            className="w-full border border-gray-300 rounded-full px-4 py-2 outline-none focus:border-blue-500"
          />

          {showSuggestions &&
            searchText.trim() !== "" &&
            searchResults.length > 0 && (
              <div className="absolute left-0 top-12 w-full bg-white rounded-xl shadow-2xl border border-gray-200 max-h-80 overflow-y-auto">

                {searchResults.map((result, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      dispatch(setSearchText(result));
                      setShowSuggestions(false);
                      setMobileSearch(false);

                      navigate(
                        `/results?search_query=${encodeURIComponent(
                          result
                        )}`
                      );
                    }}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 cursor-pointer transition"
                  >
                    <img
                      src={SEARCH_ICON}
                      alt=""
                      className="w-4 h-4 opacity-70"
                    />

                    <p className="text-sm">
                      {result}
                    </p>
                  </div>
                ))}
              </div>
            )}
        </div>

        <button
          onClick={handleSearchClick}
          className="p-2 rounded-full hover:bg-gray-100"
        >
          <img
            src={SEARCH_ICON}
            alt="search"
            className="w-6 h-6"
          />
        </button>
      </div>
    )
  }
    </>
  );
};

export default Header;