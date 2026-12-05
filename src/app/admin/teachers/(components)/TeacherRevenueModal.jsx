"use client";

import useGet from "@/app/(hooks)/useGet";
import { toPersianDate } from "@/app/Utils/date";
import { toPersianNumbers } from "@/app/Utils/toPersianNumbers";
import Modal from "../../(components)/Modal";

function toCents(value) {
  const [whole, fraction = ""] = String(value ?? "0").split(".");
  return BigInt(whole) * 100n + BigInt(fraction.padEnd(2, "0").slice(0, 2));
}

function formatMoney(cents) {
  const whole = (cents / 100n).toLocaleString("fa-IR");
  const fraction = cents % 100n;
  const decimal = fraction === 0n
    ? ""
    : `٫${toPersianNumbers(fraction.toString().padStart(2, "0"))}`;
  return `${whole}${decimal} تومان`;
}

export default function TeacherRevenueModal({ teacher, teacherName, onClose }) {
  const {
    data: transactions = [],
    isLoading,
    isError,
    refetch,
  } = useGet("teacher-transactions/", ["teacher-transactions", teacher.id], {
    params: { teacher_id: teacher.id },
  });
  const { data: courses = [] } = useGet("admin/course/courses", "admin-courses");
  const courseTitles = new Map(courses.map((course) => [course.id, course.title]));

  const totals = transactions.reduce(
    (result, transaction) => {
      const sale = toCents(transaction.sale_amount);
      const teacherShare = toCents(transaction.teacher_amount);
      result.sales += sale;
      result.teacherShare += teacherShare;
      result.siteShare += sale - teacherShare;
      if (!transaction.is_settled) result.unsettled += teacherShare;
      return result;
    },
    { sales: 0n, teacherShare: 0n, siteShare: 0n, unsettled: 0n },
  );

  return (
    <Modal title={`ریز درآمدهای ${teacherName}`} onClose={onClose} wide>
      <div dir="rtl" className="space-y-5">
        {isLoading ? (
          <p className="py-10 text-center text-slate-500">در حال دریافت تراکنش‌ها...</p>
        ) : isError ? (
          <div className="py-10 text-center">
            <p className="mb-3 text-red-600">دریافت تراکنش‌ها ناموفق بود.</p>
            <button type="button" onClick={() => refetch()} className="btn btn-primary">تلاش دوباره</button>
          </div>
        ) : (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["مجموع فروش دوره‌ها", totals.sales],
                ["کل سهم مدرس", totals.teacherShare],
                ["قابل پرداخت به مدرس", totals.unsettled],
                ["درآمد سایت", totals.siteShare],
              ].map(([label, amount]) => (
                <div key={label} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">{label}</p>
                  <p className="mt-2 text-lg font-bold text-slate-900">{formatMoney(amount)}</p>
                </div>
              ))}
            </div>

            {transactions.length === 0 ? (
              <p className="py-8 text-center text-slate-500">برای این مدرس تراکنشی ثبت نشده است.</p>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[760px] text-right text-sm">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr>
                      <th className="p-3 font-medium">دوره و تاریخ</th>
                      <th className="p-3 font-medium">فروش</th>
                      <th className="p-3 font-medium">درصد مدرس</th>
                      <th className="p-3 font-medium">سهم مدرس</th>
                      <th className="p-3 font-medium">سهم سایت</th>
                      <th className="p-3 font-medium">تسویه</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {transactions.map((transaction) => (
                      <tr key={transaction.id}>
                        <td className="p-3">
                          <p className="font-medium text-slate-900">
                            {courseTitles.get(transaction.course_id) || `دوره شماره ${toPersianNumbers(transaction.course_id)}`}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">{toPersianDate(transaction.created_at)}</p>
                        </td>
                        <td className="p-3 whitespace-nowrap">{formatMoney(toCents(transaction.sale_amount))}</td>
                        <td className="p-3 whitespace-nowrap">
                          {Number(transaction.share_percent).toLocaleString("fa-IR")}٪
                        </td>
                        <td className="p-3 whitespace-nowrap">{formatMoney(toCents(transaction.teacher_amount))}</td>
                        <td className="p-3 whitespace-nowrap">
                          {formatMoney(toCents(transaction.sale_amount) - toCents(transaction.teacher_amount))}
                        </td>
                        <td className="p-3 whitespace-nowrap">
                          {transaction.is_settled ? "تسویه‌شده" : "پرداخت‌نشده"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </Modal>
  );
}
