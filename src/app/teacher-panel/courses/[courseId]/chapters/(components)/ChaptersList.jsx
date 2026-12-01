
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { FiPlus, FiSave, FiInfo, FiBookOpen } from "react-icons/fi";
import { useQueryClient } from "@tanstack/react-query";

import useMutationData from "@/app/(hooks)/useMutationData";
import { ChapterRow, gridClass } from "./ChapterRow";

const sortByOrder = (list) =>
  [...(list ?? [])].sort((a, b) => a.order_index - b.order_index);

export function ChaptersList({ initialChapters }) {
  const basePath = usePathname();
  const client = useQueryClient();

  const [chapters, setChapters] = useState(() => sortByOrder(initialChapters));
  const [changed, setChanged] = useState(false);

  useEffect(() => {
    setChapters(sortByOrder(initialChapters));
    setChanged(false);
  }, [initialChapters]);

  const { mutate: update_index, isPending: saving } = useMutationData(
    "section/update_list_order",
    "post",
    "update_sections_order",
    "با موفقیت تغییر کرد ",
    {
      onSuccess: () => {
        client.invalidateQueries({ queryKey: ["get_chapters"] });
      },
    },
  );

  function handleDragEnd({ active, over }) {
    if (!over || active.id === over.id) return;

    const from = chapters.findIndex((c) => c.id === active.id);
    const to = chapters.findIndex((c) => c.id === over.id);
    if (from === -1 || to === -1) return;

    const reordered = arrayMove(chapters, from, to).map((chapter, index) => ({
      ...chapter,
      order_index: index,
    }));

    setChapters(reordered);
    setChanged(true);
  }

  function handleSave() {
    const payload = chapters.map((chapter) => ({
      id: chapter.id,
      order_index: chapter.order_index,
    }));

    update_index({ data: payload }, { onSuccess: () => setChanged(false) });
  }

  return (
    <div className="flex flex-col lg:flex-row lg:items-start gap-6">
      <section className="flex-1 min-w-0 space-y-4">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div
            className={`${gridClass} bg-slate-50 border-b border-slate-200 px-4 py-4 text-xs sm:text-sm font-bold text-slate-600`}
          >
            <span>ردیف</span>
            <span>عنوان</span>
            <span>ویرایش جزئیات</span>
            <span>ویرایش جلسات</span>
            <span>حذف</span>
          </div>

          <DndContext
            id="chapters-dnd"
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={chapters.map((c) => c.id)}
              strategy={verticalListSortingStrategy}
            >
              {chapters.map((chapter, index) => (
                <ChapterRow
                  key={chapter.id}
                  chapter={chapter}
                  index={index}
                  basePath={basePath}
                />
              ))}
            </SortableContext>
          </DndContext>

          {chapters.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 px-4">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-50 text-blue-500 mb-4">
                <FiBookOpen size={26} />
              </div>
              <p className="text-slate-700 font-semibold text-sm">
                هنوز فصلی اضافه نشده است.
              </p>
              <p className="text-slate-400 text-xs mt-2">
                برای شروع، اولین فصل دوره را اضافه کنید.
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-blue-50/70 border border-blue-100 px-4 py-3">
          <FiInfo className="text-blue-500 shrink-0" size={17} />
          <p className="text-xs sm:text-sm text-slate-600">
            با گرفتن و کشیدن فصل‌ها می‌توانید ترتیب نمایش آن‌ها را تغییر دهید.
          </p>
        </div>
      </section>

      <aside className="flex flex-col gap-4 w-full lg:w-64 lg:sticky lg:top-6">
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-4">
          <div>
            <h3 className="font-bold text-slate-800 text-sm">
              مدیریت فصل‌ها
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              فصل‌های دوره را مدیریت کنید.
            </p>
          </div>

          <div className="flex items-center justify-between py-3 border-y border-slate-100">
            <span className="text-xs text-slate-500">تعداد فصل‌ها</span>
            <span className="text-sm font-bold text-slate-700">
              {chapters.length}
            </span>
          </div>

          <Link
            href={`${basePath}/edit`}
            className="flex justify-between items-center gap-3 w-full bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-200 px-4 py-3 rounded-lg text-slate-700 hover:text-blue-600 transition-all duration-200"
          >
            <span className="text-sm font-semibold">افزودن فصل جدید</span>
            <FiPlus size={19} />
          </Link>

          <button
            type="button"
            onClick={handleSave}
            disabled={!changed || saving}
            className="flex justify-center items-center gap-2 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed px-4 py-3.5 rounded-lg text-white text-sm font-semibold transition-all duration-200 shadow-sm shadow-blue-100"
          >
            <FiSave size={17} />
            {saving ? "در حال ذخیره..." : "ذخیره تغییرات"}
          </button>

          {changed && (
            <p className="text-xs text-amber-600 text-center">
              ترتیب فصل‌ها تغییر کرده و ذخیره نشده است.
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}
