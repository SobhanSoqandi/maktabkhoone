"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { TbInvoice } from "react-icons/tb";
import { api } from "../../../../data/server";

const money = (value) => Number(value).toLocaleString("fa-IR");

export default function CartSummary({ courses }) {
  const router = useRouter();
  const order = useMutation({
    mutationFn: async () => (await api.post("order")).data,
    onSuccess: ({ id }) => router.push(`/orders/${id}/review`),
  });

  return (
    <aside dir="rtl" className="rounded-3xl border border-slate-200 bg-white p-5">
      <h2 className="mb-6 flex items-center gap-2 text-xl font-bold"><TbInvoice /> خلاصهٔ سبد</h2>
      <dl className="space-y-4 text-sm">
        <div className="flex justify-between"><dt>جمع دوره‌ها</dt><dd>{money(courses.price)} تومان</dd></div>
        <div className="flex justify-between text-emerald-700"><dt>تخفیف دوره‌ها</dt><dd>{money(courses.total_discount)} تومان</dd></div>
        <div className="flex justify-between border-t border-slate-200 pt-4 font-bold"><dt>مبلغ قابل پرداخت</dt><dd>{money(courses.total_price)} تومان</dd></div>
      </dl>
      {order.isError && <p role="alert" className="mt-4 text-sm text-red-700">باز کردن سفارش ممکن نشد. دوباره تلاش کنید.</p>}
      <button type="button" disabled={order.isPending} onClick={() => order.mutate()} className="mt-6 w-full rounded-xl bg-emerald-700 px-4 py-3 font-bold text-white disabled:opacity-60">
        {order.isPending ? "در حال آماده‌سازی سفارش…" : "ادامه خرید"}
      </button>
    </aside>
  );
}
