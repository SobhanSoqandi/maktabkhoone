"use client";

import { useState } from "react";
import useGet from "@/app/(hooks)/useGet";
import HeaderStats from "./(header-stats)/HeaderStats";
import ChartStats from "./(chart-stats)/ChartStats";
import Loading from "@/app/(components)/Loading";

const ranges = [
  { days: 7, label: "۷ روز" },
  { days: 30, label: "۳۰ روز" },
  { days: 90, label: "۹۰ روز" },
  { days: 365, label: "یک سال" },
];

const iso = (d) => d.toISOString().slice(0, 10);

const select = ({ total_revenue, points }) => ({
  total: Number(total_revenue),
  points: points.map((p) => ({ date: p.date, amount: Number(p.revenue) })),
});

export default function PaymentStats() {
  const [days, setDays] = useState(30);

  const { data, isLoading, isError, refetch } = useGet("teachers/me/revenue", ["teacher-revenue", days], {
    params: { start_date: iso(new Date(Date.now() - days * 864e5)), end_date: iso(new Date()) },
    select,
  });

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex gap-2">
        {ranges.map((r) => (
          <button
            key={r.days}
            onClick={() => setDays(r.days)}
            className={`rounded-lg px-4 py-2 text-sm ${days === r.days ? "bg-blue-600 text-white" : "border border-gray-200 bg-white text-gray-600"}`}
          >
            {r.label}
          </button>
        ))}
      </div>

      {isLoading && <Loading lable=" درحال دریافت تراک " />}

      {isError && (
        <div className="py-20 text-center">
          <p className="mb-3 text-gray-500">خطا در دریافت اطلاعات</p>
          <button onClick={() => refetch()} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white">
            تلاش مجدد
          </button>
        </div>
      )}

      {data && (
        <>
          <HeaderStats total={data.total} />
          <ChartStats points={data.points} />
        </>
      )}
    </div>
  );
}
