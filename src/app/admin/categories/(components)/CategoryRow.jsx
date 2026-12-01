"use client";

import { useState } from "react";
import { FiEdit2, FiFolder, FiTrash2 } from "react-icons/fi";
import { useQueryClient } from "@tanstack/react-query";
import useMutationData from "@/app/(hooks)/useMutationData";
import { base_url } from "../../../../../data/info";
import Modal from "./Modal";

export default function CategoryRow({ category, byParent, onEdit, depth = 0 }) {
  const [confirm, setConfirm] = useState(false);
  const queryClient = useQueryClient();
  const children = byParent[category.id] ?? [];

  const { mutate, isPending } = useMutationData(
    `categories/${category.id}`,
    "delete",
    "category-delete",
    "دسته‌بندی حذف شد",
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["categories"] });
        setConfirm(false);
      },
    },
  );

  return (
    <>
      <div
        style={{ paddingRight: `${depth * 28 + 16}px` }}
        className="flex items-center gap-3 py-3 pl-4 border-gray-100 border-b"
      >
        <div className="flex justify-center items-center bg-blue-50 rounded-xl size-11 overflow-hidden text-blue-500 shrink-0">
          {category.icon ? (
            <img src={base_url + category.icon} alt="" className="size-full object-cover" />
          ) : (
            <FiFolder size={20} />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <p className="font-medium truncate">{category.title}</p>
          <p dir="ltr" className="text-gray-400 text-xs text-right truncate">
            {category.slug}
          </p>
        </div>

        {children.length > 0 && (
          <span className="badge text-xs">{children.length} زیرمجموعه</span>
        )}

        <button onClick={() => onEdit(category)} className="btn btn-primary">
          <FiEdit2 size={16} />
        </button>
        <button
          onClick={() => setConfirm(true)}
          className="hover:bg-red-50 border border-red-200 text-red-500 btn"
        >
          <FiTrash2 size={16} />
        </button>
      </div>

      {children.map((c) => (
        <CategoryRow
          key={c.id}
          category={c}
          byParent={byParent}
          onEdit={onEdit}
          depth={depth + 1}
        />
      ))}

      {confirm && (
        <Modal title="حذف دسته‌بندی" onClose={() => setConfirm(false)}>
          <p className="mb-4 text-gray-600 text-sm">
            آیا از حذف «{category.title}» مطمئن هستید؟
          </p>
          <div className="flex gap-2">
            <button
              disabled={isPending}
              onClick={() => mutate()}
              className="flex-1 bg-red-500 hover:bg-red-600 disabled:opacity-60 text-white btn"
            >
              {isPending ? "در حال حذف..." : "حذف"}
            </button>
            <button onClick={() => setConfirm(false)} className="flex-1 btn btn-light">
              انصراف
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
