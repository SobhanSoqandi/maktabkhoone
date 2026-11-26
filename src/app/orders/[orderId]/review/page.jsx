"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { LuArrowRight, LuReceiptText, LuTag } from "react-icons/lu";
import OrderCourseCard from "./OrderCourseCard";
import { useAuth } from "@/context/AuthContext";
import { api } from "../../../../../data/server";

const money = (value) => Number(value).toLocaleString("fa-IR");
const statusLabels = { pending: "در انتظار پرداخت", paid: "پرداخت‌شده", cancelled: "لغوشده", failed: "ناموفق" };
const couponErrors = {
  "Coupon not found": "کد تخفیف پیدا نشد.",
  "Coupon expired": "کد تخفیف منقضی شده است.",
  "This coupon is not for this user": "این کد برای حساب شما قابل استفاده نیست.",
  "Coupon usage limit reached": "ظرفیت استفاده از این کد تکمیل شده است.",
  "You have already used this coupon": "قبلاً از این کد استفاده کرده‌اید.",
};

export default function OrderReviewPage() {
  const { orderId } = useParams();
  const { user, loading, isLoggedIn } = useAuth();
  const [code, setCode] = useState("");
  const queryClient = useQueryClient();
  const queryKey = ["order-review", user?.id, orderId];
  const order = useQuery({
    queryKey,
    queryFn: async ({ signal }) => (await api.get(`order/${orderId}`, { signal })).data,
    enabled: !loading && isLoggedIn,
    retry: false,
  });
  const coupon = useMutation({
    mutationFn: async (value) => (await api.post(`coupon/orders/${orderId}/apply`, { code: value })).data,
    onSuccess: (result, submittedCode) => {
      queryClient.setQueryData(queryKey, (previous) => previous && ({
        ...previous,
        coupon_id: result.coupon_id,
        coupon_code: submittedCode,
        coupon_discount_amount: result.coupon_discount_amount,
        total_amount: result.total_amount,
      }));
    },
  });
  const detail = order.data;

  return (
    <main dir="rtl" className="mx-auto min-h-[65vh] max-w-7xl px-4 py-8 sm:py-12">
      <Link href="/cart" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-800">
        <LuArrowRight aria-hidden="true" /> بازگشت به سبد خرید
      </Link>
      <header className="mb-7 mt-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="flex items-center gap-3 text-2xl font-black text-slate-900 sm:text-3xl">
          <LuReceiptText className="text-emerald-700" aria-hidden="true" /> مرور و تأیید سفارش
        </h1>
        {detail && <p className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">سفارش {money(detail.id)} · {statusLabels[detail.status]}</p>}
      </header>
      {loading || order.isLoading ? <p role="status">در حال دریافت سفارش…</p> : !isLoggedIn ? (
        <p role="status">برای مرور سفارش وارد حساب خود شوید.</p>
      ) : order.isError || !detail ? (
        <p role="alert" className="text-red-700">دریافت سفارش ممکن نشد. از سبد خرید دوباره وارد شوید.</p>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7">
            <h2 className="mb-3 text-lg font-bold">دوره‌های سفارش</h2>
            <ul className="space-y-3">
              {detail.items.map((item) => (
                <OrderCourseCard key={item.id} item={item} money={money} />
              ))}
            </ul>
          </section>
          <aside className="space-y-5 rounded-3xl border border-emerald-100 bg-white p-5 sm:p-6">
            <h2 className="text-lg font-bold">خلاصهٔ سفارش</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between"><dt>مبلغ دوره‌ها پس از تخفیف</dt><dd>{money(detail.items.reduce((total, item) => total + Number(item.final_price), 0))} تومان</dd></div>
              {detail.coupon_id && <div className="flex justify-between text-emerald-700"><dt>تخفیف کوپن</dt><dd>{money(detail.coupon_discount_amount)} تومان</dd></div>}
              <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold"><dt>مبلغ نهایی</dt><dd>{money(detail.total_amount)} تومان</dd></div>
            </dl>
            {detail.status === "pending" && (
              <>
                {detail.coupon_id ? (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500" role="status">
                    کد تخفیف اعمال شد
                    {detail.coupon_code && <bdi className="ms-2 font-semibold">{detail.coupon_code}</bdi>}
                  </div>
                ) : (
                <form onSubmit={(event) => { event.preventDefault(); if (!detail.coupon_id && code.trim() && !coupon.isPending) coupon.mutate(code.trim()); }}>
                  <label htmlFor="coupon-code" className="mb-2 flex items-center gap-2 text-sm font-semibold"><LuTag aria-hidden="true" /> کد تخفیف</label>
                  <div className="flex gap-2">
                    <input id="coupon-code" dir="ltr" value={code} disabled={coupon.isPending} maxLength={50} onChange={(event) => setCode(event.target.value)} className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-2" />
                    <button disabled={!code.trim() || coupon.isPending} className="rounded-xl bg-emerald-50 px-4 font-semibold text-emerald-900 disabled:opacity-50">{coupon.isPending ? "در حال اعمال…" : "اعمال"}</button>
                  </div>
                  {coupon.isError && <p role="alert" className="mt-2 text-sm text-red-700">{couponErrors[coupon.error?.response?.data?.detail] ?? "اعمال کد تخفیف ممکن نشد."}</p>}
                </form>
                )}
                <button type="button" disabled aria-describedby="payment-status" className="w-full rounded-xl bg-slate-200 px-4 py-3 font-bold text-slate-600">تأیید و پرداخت</button>
                <p id="payment-status" className="text-sm text-slate-600">پرداخت آنلاین هنوز فعال نشده است.</p>
              </>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}
