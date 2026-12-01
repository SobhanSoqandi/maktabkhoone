"use client";

import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import HeroCard from "./(components)/HeroCard";
import HeroForm from "./(components)/HeroForm";
import useGet from "@/app/(hooks)/useGet";

export default function Page() {
  const { data: heroes = [], isLoading } = useGet("heroes/", "heroes");
  const [form, setForm] = useState(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-xl">مدیریت اسلایدر</h1>
        <button onClick={() => setForm({})} className="btn btn-success">
          <FiPlus size={18} />
          افزودن اسلاید
        </button>
      </div>

      {isLoading ? (
        <div className="gap-4 grid sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-100 rounded-2xl h-72 animate-pulse" />
          ))}
        </div>
      ) : heroes.length === 0 ? (
        <p className="py-20 text-gray-500 text-center">هنوز اسلایدی ثبت نشده است</p>
      ) : (
        <div className="gap-4 grid sm:grid-cols-2 xl:grid-cols-3">
          {heroes.map((hero) => (
            <HeroCard key={hero.id} hero={hero} onEdit={() => setForm(hero)} />
          ))}
        </div>
      )}

      {form && (
        <HeroForm
          hero={form.id ? form : null}
          onClose={() => setForm(null)}
        />
      )}
    </div>
  );
}
