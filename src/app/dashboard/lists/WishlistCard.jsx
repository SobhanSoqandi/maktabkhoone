
"use client";

import Image from "next/image";
import Link from "next/link";
import { base_url } from "../../../../data/info";
import { HiOutlineClock } from "react-icons/hi2";
import { courseLevels } from "@/app/Utils/constants";
import { toPersianNumbers } from "@/app/Utils/toPersianNumbers";
import { IoMdPricetags } from "react-icons/io";
import { FiBookmark } from "react-icons/fi";

export default function WishlistCourseCard({ course, wishlistId, onRemove, isRemoving, removeDisabled }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/60">
      <Link href={`/Home/courses/${course.id}/${course.slug}`} className="block">
      <div className="relative h-48 overflow-hidden bg-blue-50">
        <Image
          src={`${base_url}${course.banner}`}
          alt={course.title}
          fill
          unoptimized
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow-sm">
          {courseLevels(course.course_level)}
        </span>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <h3 className="line-clamp-2 min-h-12 text-base font-bold leading-6 text-gray-800 transition-colors group-hover:text-blue-700">
          {course.title}
        </h3>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <HiOutlineClock size={18} className="text-blue-600" />
          <span>{toPersianNumbers(course.course_hour)} ساعت آموزش</span>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <IoMdPricetags size={17} className="text-emerald-600" />
            <span>قیمت دوره</span>
          </div>

          <div className="flex items-baseline gap-1">
            <span className="text-lg font-extrabold text-emerald-800">
              {toPersianNumbers(course.price)}
            </span>
            <span className="text-xs text-gray-500">تومان</span>
          </div>
        </div>
      </div>
      </Link>
      <button
        type="button"
        onClick={() => onRemove(wishlistId)}
        disabled={removeDisabled}
        aria-busy={isRemoving}
        aria-label={`حذف ${course.title} از دوره‌های ذخیره‌شده`}
        title="حذف از ذخیره‌شده‌ها"
        className="absolute left-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-white/95 text-rose-600 shadow-sm transition hover:scale-105 hover:bg-rose-50 disabled:cursor-wait disabled:opacity-50"
      >
        <FiBookmark size={19} fill="currentColor" aria-hidden="true" />
      </button>
    </div>
  );
}
