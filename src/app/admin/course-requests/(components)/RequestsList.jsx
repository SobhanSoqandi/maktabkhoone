"use client";

import { useState } from "react";
import useGet from "@/app/(hooks)/useGet";
import Loading from "@/app/(components)/Loading";
import RequestCard, { statusKey, statuses } from "./RequestCard";

export default function RequestsList() {
  const { data: courses = [], isLoading } = useGet("admin/coursecourses", "admin-courses");
  const [filter, setFilter] = useState("pending");

  const keyOf = (c) => statusKey[c.status] || "pending";

  const tabs = [
    ...Object.entries(statuses).map(([key, { label }]) => [
      key,
      label,
      courses.filter((c) => keyOf(c) === key).length,
    ]),
    ["all", "همه", courses.length],
  ];

  const items = filter === "all" ? courses : courses.filter((c) => keyOf(c) === filter);

  if (isLoading) return <Loading lable="درحال بارگیری . . ." />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {tabs.map(([key, label, n]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`btn ${filter === key ? "btn-success" : "btn-light bg-white"}`}
          >
            {label}
            <span className="opacity-70 text-xs">{n.toLocaleString("fa-IR")}</span>
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <p className="py-20 text-gray-500 text-center">درخواستی پیدا نشد</p>
      ) : (
        <div className="gap-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
          {items.map((course) => (
            <RequestCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
