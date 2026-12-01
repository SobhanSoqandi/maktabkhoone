import Image from "next/image";
import { LuBookOpen } from "react-icons/lu";
import { courseLevels } from "@/app/Utils/constants";
import { base_url } from "../../../../../data/info";

export default function OrderCourseCard({ item, money }) {
  const { course } = item;
  const title = course?.title ?? item.course_title ?? `دورهٔ ${money(item.course_id)}`;
  return (
    <li className="flex flex-col gap-4 rounded-2xl border border-slate-200 p-4 sm:min-h-40 sm:flex-row sm:items-center">
      <div className="relative flex h-40 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-100 sm:h-28 sm:w-36">
        {course?.banner ? (
          <Image src={base_url + course.banner} alt={title} fill unoptimized className="object-cover" />
        ) : (
          <LuBookOpen size={28} className="text-slate-400" aria-hidden="true" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-bold leading-7 text-slate-800">{title}</h3>
        <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-600">
          {course?.course_level && <span className="rounded-lg bg-slate-100 px-2 py-1">{courseLevels(course.course_level)}</span>}
          {course?.course_hour > 0 && <span className="rounded-lg bg-slate-100 px-2 py-1">{money(course.course_hour)} ساعت</span>}
        </div>
      </div>
      <div className="space-y-1 border-t border-slate-100 pt-2 text-sm sm:border-0 sm:pt-0 sm:text-left">
        {Number(item.discount_amount) > 0 && (
          <>
            <del className="block text-slate-500">{money(item.price)} تومان</del>
            <p className="text-emerald-700">{money(item.discount_amount)} تومان تخفیف دوره</p>
          </>
        )}
        <p className="font-bold text-slate-900">{money(item.final_price)} تومان</p>
      </div>
    </li>
  );
}
