
"use client";

import Link from "next/link";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  FiMenu,
  FiPlayCircle,
  FiTrash2,
  FiEdit3,
} from "react-icons/fi";

export const gridClass =
  "grid grid-cols-[72px_1fr_130px_90px] items-center gap-2 px-4";

export function UnitRow({ unit, index, basePath, onDelete }) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: unit.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${gridClass} border-b border-slate-100 bg-white py-5 text-sm text-slate-700 transition-colors duration-200 hover:bg-slate-50/80`}
    >
      <div className="flex items-center gap-3">
        <span className="font-medium text-slate-500">
          {(index + 1).toLocaleString("fa-IR")}
        </span>

        <button
          type="button"
          className="touch-none cursor-grab text-slate-400 transition-colors hover:text-blue-600 active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <FiMenu size={17} />
        </button>
      </div>

      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
          <FiPlayCircle size={19} />
        </div>

        <span className="truncate font-medium text-slate-700">
          {unit.title}
        </span>
      </div>

      <Link
        href={`${basePath}/edit/${unit.id}`}
        className="flex w-fit items-center gap-1.5 text-blue-600 transition-colors hover:text-blue-800 hover:underline"
      >
        <FiEdit3 size={14} />
        جزئیات
      </Link>

      <button
        type="button"
        onClick={() => onDelete(unit.id)}
        className="flex w-fit items-center justify-center gap-1.5 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs font-medium text-red-600 transition-all hover:border-red-200 hover:bg-red-100"
      >
        <FiTrash2 size={14} />
        حذف
      </button>
    </div>
  );
}
