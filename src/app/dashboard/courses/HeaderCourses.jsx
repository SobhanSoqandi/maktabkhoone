"use client";

import { useMemo } from "react";
import SelectBox from "@/app/(components)/SelectBox";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { HiMagnifyingGlass } from "react-icons/hi2";

export default function HeaderCourses({ categories }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const options = useMemo(
    () => [
      { id: 0, title: "همه دسته‌بندی‌ها", value: "" },
      ...(categories || []).map((c) => ({
        id: c.id,
        title: c.title,
        value: String(c.id),
      })),
    ],
    [categories]
  );

  const updateQuery = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());
    value ? params.set(key, value) : params.delete(key);
    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="grid gap-4 md:grid-cols-[1fr_220px]">
        <div className="relative">
          <HiMagnifyingGlass className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl text-gray-400" />
          <input
            type="text"
            defaultValue={searchParams.get("search") || ""}
            onChange={(e) => updateQuery("search", e.target.value)}
            placeholder="جستجو در دوره‌ها..."
            className="h-12 w-full md:max-w-96 rounded-xl border border-gray-200 pr-12 pl-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <SelectBox
          value={searchParams.get("category") || ""}
          onChange={(value) => updateQuery("category", value)}
          options={options}
          placeholder="دسته‌بندی"
        />
      </div>
    </div>
  );
}