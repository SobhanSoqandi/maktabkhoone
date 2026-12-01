"use client";

import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import useGet from "@/app/(hooks)/useGet";
import Loading from "@/app/(components)/Loading";
import CategoryRow from "./(components)/CategoryRow";
import CategoryForm from "./(components)/CategoryForm";

export default function Page() {
  const { data: categories = [], isLoading } = useGet("categories/", "categories");
  const [form, setForm] = useState(null);

  const byParent = categories.reduce((acc, c) => {
    const key = c.parent_id || 0;
    (acc[key] ??= []).push(c);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="font-bold text-xl">مدیریت دسته‌بندی‌ها</h1>
        <button onClick={() => setForm({})} className="btn btn-success">
          <FiPlus size={18} />
          افزودن دسته‌بندی
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        {isLoading ? (
          <Loading lable="درحال بارگیری . . ." />
        ) : !byParent[0] ? (
          <p className="py-20 text-gray-500 text-center">هنوز دسته‌بندی‌ای ثبت نشده است</p>
        ) : (
          byParent[0].map((c) => (
            <CategoryRow
              key={c.id}
              category={c}
              byParent={byParent}
              onEdit={setForm}
            />
          ))
        )}
      </div>

      {form && (
        <CategoryForm
          category={form.id ? form : null}
          categories={categories}
          onClose={() => setForm(null)}
        />
      )}
    </div>
  );
}
