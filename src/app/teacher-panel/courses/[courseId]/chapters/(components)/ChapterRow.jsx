
"use client";

import { useState } from "react";
import Link from "next/link";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FiMenu, FiTrash2 } from "react-icons/fi";
import useMutationData from "@/app/(hooks)/useMutationData";
import { useQueryClient } from "@tanstack/react-query";
import ConfirmDelete from "@/app/(components)/ConfirmDelete";

export const gridClass =
  "grid grid-cols-[72px_1fr_130px_130px_90px] items-center gap-2 px-4";

export function ChapterRow({ chapter, index, basePath, onDelete }) {
  const [showConfirm, setShowConfirm] = useState(false);

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: chapter.id });

  const queryClient = useQueryClient();

  const { mutate: delete_chapter, isPending: deleting } = useMutationData(
    `section/id?section_id=${chapter.id}`,
    "delete",
    "delete_chapter",
    "فصل با موفقیت حذف شد ",
  );

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  function handleDelete() {
    delete_chapter(
      {},
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["get_chapters"] });
          setShowConfirm(false);
        },
      },
    );
  }

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        className={`${gridClass} border-b border-slate-100 bg-white py-5 text-sm text-slate-700 transition-colors hover:bg-slate-50/80`}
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

        <span className="truncate font-medium text-slate-700">
          {chapter.title}
        </span>

        <Link
          href={`${basePath}/edit?chapterId=${chapter.id}`}
          className="text-blue-600 transition-colors hover:text-blue-800 hover:underline"
        >
          ویرایش جزئیات
        </Link>

        <Link
          href={`${basePath}/${chapter.id}/units`}
          className="text-blue-600 transition-colors hover:text-blue-800 hover:underline"
        >
          ویرایش جلسات
        </Link>

        <button
          type="button"
          onClick={() => setShowConfirm(true)}
          disabled={deleting}
          className="flex items-center justify-center gap-1.5 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs font-medium text-red-600 transition-all hover:border-red-200 hover:bg-red-100 disabled:opacity-50"
        >
          <FiTrash2 size={14} />
          حذف
        </button>
      </div>

      <ConfirmDelete
        open={showConfirm}
        title={`آیا از حذف فصل «${chapter.title}» مطمئن هستید؟`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setShowConfirm(false)}
      />
    </>
  );
}
