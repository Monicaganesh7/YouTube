import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { categories } from "../utils/data";
import { setCategory } from "../utils/categorySlice";

const ButtonList = () => {
  const dispatch = useDispatch();

  const selectedCategory = useSelector(
    (store) => store.category.selectedCategory
  );

  return (
    <div className="sticky top-14 z-20 bg-white border-b border-gray-100">

      <div className="overflow-x-auto no-scrollbar">

        <div className="flex w-max gap-3 px-3 sm:px-6 py-3">

          {categories.map((button) => (
            <button
              key={button.id}
              onClick={() => dispatch(setCategory(button.query))}
              className={`flex-shrink-0 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-all duration-200
              ${
                selectedCategory === button.query
                  ? "bg-black text-white shadow-sm"
                  : "bg-gray-100 text-gray-800 hover:bg-gray-200 active:scale-95"
              }`}
            >
              {button.name}
            </button>
          ))}

        </div>

      </div>

    </div>
  );
};

export default ButtonList;