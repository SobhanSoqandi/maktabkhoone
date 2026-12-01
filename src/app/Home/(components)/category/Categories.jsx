"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { HiOutlineViewGrid } from "react-icons/hi";
import { FiChevronDown, FiArrowLeft } from "react-icons/fi";
import CategoryItem from "./CategoryItem";

export default function Categories({ categories }) {
  const [isHover, setIsHover] = useState(false);
  const [isClick, setIsClick] = useState(false);
  const [path, setPath] = useState([]);

  const wrapperRef = useRef(null);

  const isOpen = isHover || isClick;

  const handleClose = () => {
    setIsClick(false);
    setIsHover(false);
    setPath([]);
  };

  const select = (item, level) => setPath([...path.slice(0, level), item]);

  const treeCategories = useMemo(() => {
    const map = {};
    categories.forEach((item) => (map[item.id] = { ...item, children: [] }));

    const tree = [];
    categories.forEach((item) =>
      item.parent_id
        ? map[item.parent_id]?.children.push(map[item.id])
        : tree.push(map[item.id]),
    );

    return tree;
  }, [categories]);

  useEffect(() => {
    const handler = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsClick(false);
        setPath([]);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const columns = useMemo(() => {
    const result = [{ items: treeCategories }];

    path.forEach((item) => {
      if (item.children?.length) result.push({ items: item.children, parent: item });
    });

    return result;
  }, [path, treeCategories]);

  return (
    <div
      ref={wrapperRef}
      className="inline-block relative"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => {
        setIsHover(false);
        if (!isClick) setPath([]);
      }}
    >
      <button
        onClick={() => setIsClick((prev) => !prev)}
        className={`flex items-center gap-2 shadow btn transition ${isOpen ? "bg-blue-50 text-blue-600" : ""}`}
      >
        <HiOutlineViewGrid className="text-xl" />
        <span>دسته‌بندی دوره‌ها</span>
        <FiChevronDown
          className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="right-0 z-50 absolute pt-2">
          <div className="flex bg-white shadow-2xl border border-gray-100 rounded-2xl overflow-hidden">
            {columns.map(({ items, parent }, level) => (
              <div
                key={level}
                className={`w-72 flex flex-col border-gray-100 ${level > 0 ? "border-r bg-gray-50/60" : ""}`}
              >
                {parent ? (
                  <Link
                    onClick={handleClose}
                    href={`/Home/courses?category_id=${parent.id}`}
                    className="group flex justify-between items-center mx-2 mt-2 px-4 py-2.5 rounded-xl font-bold text-blue-600 text-sm hover:bg-blue-50 transition"
                  >
                    همه‌ی {parent.title}
                    <FiArrowLeft className="transition-transform group-hover:-translate-x-1" />
                  </Link>
                ) : (
                  <p className="px-6 pt-4 pb-1 font-bold text-gray-400 text-xs">
                    دسته‌بندی‌ها
                  </p>
                )}

                <div className="py-2 max-h-96 overflow-y-auto">
                  {items.map((item) => (
                    <CategoryItem
                      key={item.id}
                      item={item}
                      level={level}
                      path={path}
                      handleHover={select}
                      handleClick={select}
                      handleClose={handleClose}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
