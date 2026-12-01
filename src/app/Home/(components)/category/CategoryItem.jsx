"use client";

import Link from "next/link";
import { FiChevronLeft, FiFolder } from "react-icons/fi";
import { base_url } from "@/../data/info";

export default function CategoryItem({
  item,
  level,
  path,
  handleHover,
  handleClick,
  handleClose,
}) {
  const count = item.children?.length ?? 0;
  const active = path[level]?.id === item.id;

  return (
    <div
      onMouseEnter={() => handleHover(item, level)}
      className={`group relative mx-2 flex items-center gap-1 rounded-xl px-2 py-2 transition-all duration-200 ${active ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-white hover:shadow-sm"}`}
    >
      {active && (
        <span className="top-1/2 -right-2 absolute bg-blue-500 rounded-full w-1 h-6 -translate-y-1/2" />
      )}

      <Link
        onClick={handleClose}
        href={`/Home/courses?category_id=${item.id}`}
        className="flex flex-1 items-center gap-3 min-w-0"
      >
        <div
          className={`flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl transition-all duration-200 group-hover:scale-105 ${active ? "bg-white shadow-sm" : "bg-blue-50"} text-blue-500`}
        >
          {item.icon ? (
            <img
              src={base_url + item.icon}
              alt=""
              className="p-1.5 size-full object-contain"
            />
          ) : (
            <FiFolder size={18} />
          )}
        </div>

        <div className="min-w-0">
          <p className="font-medium text-sm truncate">{item.title}</p>
          {count > 0 && (
            <p className="text-gray-400 text-xs">{count} زیرمجموعه</p>
          )}
        </div>
      </Link>

      {count > 0 && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleClick(item, level);
          }}
          className="flex justify-center items-center hover:bg-white hover:shadow-sm rounded-full size-8 text-gray-400 hover:text-blue-600 transition-all duration-200"
        >
          <FiChevronLeft
            size={18}
            className={`transition-transform duration-300 ${active ? "-rotate-90" : "group-hover:-translate-x-0.5"}`}
          />
        </button>
      )}
    </div>
  );
}
