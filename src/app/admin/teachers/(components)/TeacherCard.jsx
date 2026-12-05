
"use client";

import { useState } from "react";
import Image from "next/image";
import { toPersianDate } from "@/app/Utils/date";
import { toPersianNumbers } from "@/app/Utils/toPersianNumbers";
import { base_url } from "../../../../../data/info";
import TeacherRevenueModal from "./TeacherRevenueModal";
import {
  FiAward,
  FiCalendar,
  FiCheckCircle,
  FiCreditCard,
  FiEye,
  FiHash,
  FiUser,
} from "react-icons/fi";

const gradients = [
  "from-blue-500 to-indigo-600",
  "from-fuchsia-500 to-purple-600",
  "from-emerald-500 to-teal-600",
  "from-orange-400 to-rose-500",
];

export default function TeacherCard({ teacher }) {
  const [revenueOpen, setRevenueOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const user = teacher.user;
  const profile = user?.student_profile;

  const name = profile?.name || user?.username || "بدون نام";
  const lastname = profile?.last_name || "";
  const avatarUrl = user?.avatar ? new URL(user.avatar, `${base_url}/`).href : null;

  const meta = [
    {
      Icon: FiCalendar,
      label: "تاریخ تولد",
      value: profile?.birthday
        ? toPersianDate(profile.birthday)
        : "ثبت نشده",
    },
    {
      Icon: FiCreditCard,
      label: "کد ملی",
      value: toPersianNumbers(teacher.national_code || "-"),
    },
    {
      Icon: FiUser,
      label: "شماره تماس",
      value: toPersianNumbers(user?.phone_number || "-"),
    },
    {
      Icon: FiHash,
      label: "شناسه مدرس",
      value: toPersianNumbers(teacher.id),
    },
  ];

  return (
    <article
      dir="rtl"
      className="group overflow-hidden rounded-[28px] bg-white shadow-[0_2px_24px_rgba(0,0,0,0.05)] ring-1 ring-[#34c759]/30 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(0,0,0,0.12)]"
    >
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-100 via-teal-50 to-sky-100">
        <span className={`absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold ${
          teacher.is_verified
            ? "bg-[#34c759]/15 text-[#248a3d]"
            : "bg-orange-100 text-orange-700"
        }`}>
          <FiCheckCircle size={14} />
          {teacher.is_verified ? "تأیید شده" : "در انتظار تأیید"}
        </span>

        {avatarUrl && !avatarError ? (
          <Image
            src={avatarUrl}
            alt={name}
            width={96}
            height={96}
            unoptimized
            onError={() => setAvatarError(true)}
            className="h-24 w-24 rounded-full object-cover ring-4 ring-white shadow-lg"
          />
        ) : (
          <span className={`flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br text-3xl font-bold text-white shadow-lg ring-4 ring-white ${gradients[teacher.id % gradients.length]}`}>
            {name[0]}
            {lastname[0] || ""}
          </span>
        )}
      </div>

      <div className="space-y-5 p-6">
        <div className="text-center">
          <h3 className="text-xl font-bold text-[#1d1d1f]">
            {name} {lastname}
          </h3>

          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] px-3.5 py-1.5 text-xs font-semibold text-[#1d1d1f]">
            <FiAward size={14} />
            {teacher.education || "تحصیلات ثبت نشده"}
          </span>

          <p className="mt-3 line-clamp-3 min-h-18 text-sm leading-6 text-[#6e6e73]">
            {teacher.bio || "بیوگرافی ثبت نشده است."}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-5 rounded-3xl bg-[#f5f5f7] p-5">
          {meta.map(({ Icon, label, value }) => (
            <div key={label} className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#1d1d1f] shadow-sm">
                <Icon size={16} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] text-[#86868b]">{label}</p>
                <p className="truncate text-sm font-semibold text-[#1d1d1f]">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setRevenueOpen(true)}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          <FiEye size={17} />
          مشاهده ریز درآمدها
        </button>
      </div>
      {revenueOpen && (
        <TeacherRevenueModal
          teacher={teacher}
          teacherName={`${name} ${lastname}`.trim()}
          onClose={() => setRevenueOpen(false)}
        />
      )}
    </article>
  );
}
