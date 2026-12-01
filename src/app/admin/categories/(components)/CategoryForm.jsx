"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { FiImage, FiTrash2 } from "react-icons/fi";
import { useQueryClient } from "@tanstack/react-query";
import Input from "@/app/(components)/Input";
import SelectBox from "@/app/(components)/SelectBox";
import useMutationData from "@/app/(hooks)/useMutationData";
import { base_url } from "../../../../../data/info";
import Modal from "./Modal";

export default function CategoryForm({ category, categories, onClose }) {
  const queryClient = useQueryClient();
  const [parent, setParent] = useState(category?.parent_id || "");

  const { register, handleSubmit, watch } = useForm({
    defaultValues: { title: category?.title ?? "", slug: category?.slug ?? "" },
  });

  const done = () => {
    queryClient.invalidateQueries({ queryKey: ["categories"] });
    onClose();
  };

  const { mutate: save, isPending } = useMutationData(
    category ? `categories/${category.id}` : "categories/",
    category ? "put" : "post",
    "category-save",
    category ? "دسته‌بندی ویرایش شد" : "دسته‌بندی ایجاد شد",
    { onSuccess: done },
  );

  const { mutate: removeIcon, isPending: removing } = useMutationData(
    `categories/${category?.id}/icon`,
    "delete",
    "category-icon-delete",
    "آیکون حذف شد",
    { onSuccess: done },
  );

  const file = watch("icon")?.[0];
  const preview = file
    ? URL.createObjectURL(file)
    : category?.icon
      ? base_url + category.icon
      : null;

  const options = [
    { id: 0, value: "", title: "بدون والد (دسته‌بندی اصلی)" },
    ...categories
      .filter((c) => c.id !== category?.id)
      .map((c) => ({ id: c.id, value: c.id, title: c.title })),
  ];

  const onSubmit = (v) => {
    const fd = new FormData();
    fd.append("title", v.title);
    fd.append("slug", v.slug);
    if (file) fd.append("icon", file);
    if (parent) fd.append("parent_id", parent);
    else if (category?.parent_id) fd.append("clear_parent", true);
    save({ data: fd });
  };

  return (
    <Modal
      wide
      title={category ? "ویرایش دسته‌بندی" : "افزودن دسته‌بندی"}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex items-center gap-3">
          <label className="flex justify-center items-center bg-gray-100 border-2 border-gray-200 border-dashed rounded-2xl size-20 overflow-hidden text-gray-500 cursor-pointer shrink-0">
            {preview ? (
              <img src={preview} alt="" className="size-full object-cover" />
            ) : (
              <FiImage size={24} />
            )}
            <input type="file" accept="image/*" hidden {...register("icon")} />
          </label>
          <p className="flex-1 text-gray-500 text-sm">آیکون دسته‌بندی (اختیاری)</p>
          {category?.icon && (
            <button
              type="button"
              disabled={removing}
              onClick={() => removeIcon()}
              className="hover:bg-red-50 border border-red-200 text-red-500 btn"
            >
              <FiTrash2 size={16} />
              حذف آیکون
            </button>
          )}
        </div>

        <div className="gap-4 grid sm:grid-cols-2">
          <div>
            <label className="block mb-1 text-gray-700 text-sm">عنوان *</label>
            <Input
              className="input"
              registerName="title"
              register={register}
              placeholder="عنوان دسته‌بندی"
            />
          </div>
          <div>
            <label className="block mb-1 text-gray-700 text-sm">اسلاگ *</label>
            <Input
              className="input"
              registerName="slug"
              register={register}
              placeholder="web-development"
            />
          </div>
        </div>

        <div>
          <label className="block mb-1 text-gray-700 text-sm">دسته‌بندی والد</label>
          <SelectBox
            value={parent}
            onChange={setParent}
            options={options}
            placeholder="انتخاب دسته‌بندی والد"
          />
        </div>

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
