"use client";

import { useState } from "react";
import useGet from "@/app/(hooks)/useGet";
import Loading from "@/app/(components)/Loading";
import RequestCard, { statuses } from "./RequestCard";

export default function RequestsList() {
  const {
    data: requests = [],
    isLoading,
    isError,
  } = useGet("teacher-requests/admin/all", "course-publish-requests", {
    params: { request_type: "publish_course" },
  });
  const [filter, setFilter] = useState("pending");

  const tabs = [
    ...Object.entries(statuses).map(([key, { label }]) => [
      key,
      label,
      requests.filter((request) => request.status === key).length,
    ]),
    ["all", "همه", requests.length],
  ];

  const items = filter === "all"
    ? requests
    : requests.filter((request) => request.status === filter);

  if (isLoading) return <Loading lable="درحال بارگیری . . ." />;
  if (isError) return <p className="py-20 text-center text-red-600">دریافت درخواست‌ها ناموفق بود.</p>;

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
          {items.map((request) => (
            <RequestCard key={request.id} request={request} />
          ))}
        </div>
      )}
    </div>
  );
}
