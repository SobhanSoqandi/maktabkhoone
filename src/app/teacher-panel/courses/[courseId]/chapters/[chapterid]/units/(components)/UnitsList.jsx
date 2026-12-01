
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import {
  FiInfo,
  FiVideo,
  FiBookOpen,
} from "react-icons/fi";

import ConfirmDelete from "@/app/(components)/ConfirmDelete";
import useMutationData from "@/app/(hooks)/useMutationData";
import { UnitRow, gridClass } from "./UnitRow";
import { UnitsSidebar } from "./UnitsSidebar";

export function UnitsList({ initialUnits }) {
  const basePath = usePathname();
  const queryClient = useQueryClient();

  const [units, setUnits] = useState(initialUnits);
  const [changed, setChanged] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    setUnits([...initialUnits].sort((a, b) => a.order_index - b.order_index));
  }, [initialUnits]);

  const { mutate: deleteUnit, isPending } = useMutationData(
    "lesson",
    "delete",
    "delete_lesson",
    "جلسه با موفقیت حذف شد",
    {
      onSuccess: () =>
        queryClient.invalidateQueries({ queryKey: ["get_units"] }),
      onSettled: () => setDeleteId(null),
    },
  );

  function handleDragEnd({ active, over }) {
    if (!over || active.id === over.id) return;

    setUnits((prev) =>
      arrayMove(
        prev,
        prev.findIndex((u) => u.id === active.id),
        prev.findIndex((u) => u.id === over.id),
      ),
    );
    setChanged(true);
  }

  function handleSave() {
    console.log(units.map((u) => u.id));
    setChanged(false);
  }

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
      <section className="min-w-0 flex-1 space-y-4">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div
            className={`${gridClass} border-b border-slate-200 bg-slate-50 px-4 py-4 text-xs font-bold text-slate-600 sm:text-sm`}
          >
            <span>ردیف</span>
            <span>عنوان</span>
            <span>ویرایش جلسه</span>
            <span>حذف</span>
          </div>

          <DndContext
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={units.map((u) => u.id)}
              strategy={verticalListSortingStrategy}
            >
              {units.map((unit, index) => (
                <UnitRow
                  key={unit.id}
                  unit={unit}
                  index={index}
                  basePath={basePath}
                  onDelete={setDeleteId}
                />
              ))}
            </SortableContext>
          </DndContext>

          {units.length === 0 && (
            <div className="flex flex-col items-center justify-center px-4 py-16">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
                <FiVideo size={26} />
              </div>

              <h3 className="text-sm font-semibold text-slate-700">
                هنوز جلسه‌ای اضافه نشده است.
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                برای شروع، اولین جلسه ویدئویی این فصل را اضافه کنید.
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50/70 px-4 py-3">
          <FiInfo className="shrink-0 text-blue-500" size={17} />

          <p className="text-xs text-slate-600 sm:text-sm">
            با گرفتن و کشیدن جلسه‌ها می‌توانید ترتیب نمایش آن‌ها را تغییر دهید.
          </p>
        </div>
      </section>

      <UnitsSidebar
        backHref={basePath.replace(/\/[^/]+\/units$/, "")}
        addHref={`${basePath}/edit/new`}
        canSave={changed}
        onSave={handleSave}
      />

      <ConfirmDelete
        open={deleteId !== null}
        loading={isPending}
        onConfirm={() => deleteUnit({ url: `/lesson/${deleteId}` })}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
