"use client";

import { useForm } from "react-hook-form";
import { FiImage } from "react-icons/fi";
import { useQueryClient } from "@tanstack/react-query";
import { base_url } from "../../../../../data/info";
import Modal from "../../(components)/Modal";
import useMutationData from "@/app/(hooks)/useMutationData";

const fields = [
  ["subtitle", "زیرعنوان"],
  ["primary_button_text", "متن دکمه اصلی"],
  ["primary_button_link", "لینک دکمه اصلی"],
  ["secondary_button_text", "متن دکمه دوم"],
  ["secondary_button_link", "لینک دکمه دوم"],
];

const keys = [...fields.map(([k]) => k), "description"];

export default function HeroForm({ hero, onClose }) {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: hero?.title ?? "",
      is_active: hero?.is_active ?? true,
      ...Object.fromEntries(keys.map((k) => [k, hero?.[k] ?? ""])),
    },
  });

  const { mutate, isPending } = useMutationData(
    hero ? `heroes/${hero.id}` : "heroes/",
    hero ? "put" : "post",
    "hero-save",
    hero ? "اسلاید ویرایش شد" : "اسلاید ایجاد شد",
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["heroes"] });
        onClose();
      },
    },
  );

  const file = watch("image")?.[0];
  const preview = file
    ? URL.createObjectURL(file)
    : hero
      ? base_url + hero.image
      : null;

  const onSubmit = (v) => {
    const fd = new FormData();
    fd.append("title", v.title);
    fd.append("is_active", v.is_active);
    keys.forEach((k) => (hero || v[k]) && fd.append(k, v[k] ?? ""));
    if (file) fd.append("image", file);
    mutate({ data: fd });
  };

  return (
    <Modal wide title={hero ? "ویرایش اسلاید" : "افزودن اسلاید"} onClose={onClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <label className="flex justify-center items-center bg-gray-100 border-2 border-gray-200 border-dashed rounded-2xl aspect-video overflow-hidden text-gray-500 cursor-pointer">
          {preview ? (
            <img src={preview} alt="" className="size-full object-cover" />
          ) : (
            <span className="flex flex-col items-center gap-2 text-sm">
              <FiImage size={28} />
              انتخاب تصویر
            </span>
          )}
          <input
            type="file"
            accept="image/*"
            hidden
            {...register("image", { required: !hero && "تصویر الزامی است" })}
          />
        </label>
        {errors.image && <p className="text-red-500 text-xs">{errors.image.message}</p>}

        <div>
          <label className="block mb-1 text-gray-700 text-sm">عنوان *</label>
          <input
            className="input"
            {...register("title", { required: "عنوان الزامی است" })}
          />
          {errors.title && <p className="mt-1 text-red-500 text-xs">{errors.title.message}</p>}
        </div>

        <div className="gap-4 grid sm:grid-cols-2">
          {fields.map(([k, label]) => (
            <div key={k}>
              <label className="block mb-1 text-gray-700 text-sm">{label}</label>
              <input className="input" {...register(k)} />
            </div>
          ))}
        </div>

        <div>
          <label className="block mb-1 text-gray-700 text-sm">توضیحات</label>
          <textarea rows={3} className="resize-none input" {...register("description")} />
        </div>

        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input type="checkbox" className="size-4 accent-blue-500" {...register("is_active")} />
          فعال باشد
        </label>

        <div className="flex gap-2 pt-2">
          <button disabled={isPending} className="flex-1 disabled:opacity-60 btn btn-success">
            {isPending ? "در حال ذخیره..." : "ذخیره"}
          </button>
          <button type="button" onClick={onClose} className="flex-1 btn btn-light">
            انصراف
          </button>
        </div>
      </form>
    </Modal>
  );
}
