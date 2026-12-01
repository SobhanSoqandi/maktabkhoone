"use client";

import { useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { useQueryClient } from "@tanstack/react-query";
import { base_url } from "../../../../../data/info";
import Modal from "../../(components)/Modal";
import useMutationData from "@/app/(hooks)/useMutationData";

export default function HeroCard({ hero, onEdit }) {
  const [confirm, setConfirm] = useState(false);
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutationData(
    `heroes/${hero.id}`,
    "delete",
    "hero-delete",
    "اسلاید حذف شد",
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["heroes"] });
        setConfirm(false);
      },
    },
  );

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
      <div className="relative bg-gray-100 aspect-video">
        <img
          src={base_url + hero.image}
          alt={hero.title}
          className="size-full object-cover"
        />
        <span
          className={`absolute top-3 right-3 badge text-xs ${hero.is_active ? "" : "bg-gray-100 text-gray-500"}`}
        >
          {hero.is_active ? "فعال" : "غیرفعال"}
        </span>
      </div>

      <div className="space-y-3 p-4">
        <div>
          <h3 className="font-bold">{hero.title}</h3>
          {hero.subtitle && <p className="text-gray-500 text-sm">{hero.subtitle}</p>}
        </div>

        <div className="flex gap-2">
          <button onClick={onEdit} className="flex-1 btn btn-primary">
            <FiEdit2 size={16} />
            ویرایش
          </button>
          <button
            onClick={() => setConfirm(true)}
            className="hover:bg-red-50 border border-red-200 text-red-500 btn"
          >
            <FiTrash2 size={16} />
          </button>
        </div>
      </div>

      {confirm && (
        <Modal title="حذف اسلاید" onClose={() => setConfirm(false)}>
          <p className="mb-4 text-gray-600 text-sm">
            آیا از حذف این اسلاید مطمئن هستید؟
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
    </div>
  );
}
