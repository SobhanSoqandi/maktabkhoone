"use client";

import { useState } from "react";
import Image from "next/image";
import { useQueryClient } from "@tanstack/react-query";
import { FiCheck, FiCheckCircle, FiClock, FiUser, FiX, FiXCircle } from "react-icons/fi";
import useMutationData from "@/app/(hooks)/useMutationData";
import { toPersianDate } from "@/app/Utils/date";
import { toPersianNumbers } from "@/app/Utils/toPersianNumbers";
import { base_url } from "../../../../../data/info";

const statuses = {
  pending: { label: "در انتظار تأیید", Icon: FiClock, style: "bg-amber-100 text-amber-800" },
  approved: { label: "تأیید شده", Icon: FiCheckCircle, style: "bg-emerald-100 text-emerald-800" },
  rejected: { label: "رد شده", Icon: FiXCircle, style: "bg-rose-100 text-rose-800" },
};

export default function TeacherRequestCard({ request, teacher }) {
  const [imageError, setImageError] = useState(false);
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutationData(
    "teacher-requests/admin/review",
    "put",
    `review-teacher-${request.id}`,
    "درخواست مدرس بررسی شد",
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["teacher-verify-requests"] });
        queryClient.invalidateQueries({ queryKey: ["teachers"] });
      },
    },
  );

  const user = teacher?.user;
  const profile = user?.student_profile;
  const name = [profile?.name, profile?.last_name].filter(Boolean).join(" ")
    || user?.username
    || `مدرس شماره ${request.teacher_id}`;
  const avatarUrl = user?.avatar
    ? new URL(user.avatar, `${base_url}/`).href
    : null;
  const status = statuses[request.status];
  const StatusIcon = status?.Icon;

  return (
    <article dir="rtl" className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="relative flex h-44 items-center justify-center bg-gradient-to-br from-sky-50 to-indigo-100">
        {status && (
          <span className={`absolute right-4 top-4 flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${status.style}`}>
            <StatusIcon size={15} />
            {status.label}
          </span>
        )}
        <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-indigo-600 text-white ring-4 ring-white">
          {avatarUrl && !imageError ? (
            <Image
              src={avatarUrl}
              alt={name}
              fill
              sizes="96px"
              unoptimized
              onError={() => setImageError(true)}
              className="object-cover"
            />
          ) : (
            <FiUser size={38} aria-hidden="true" />
          )}
        </div>
      </div>

      <div className="space-y-4 p-5">
        <h2 className="text-center text-lg font-bold text-slate-900">{name}</h2>
        <div className="space-y-1 text-sm text-slate-600">
          <p>شناسه درخواست {toPersianNumbers(request.id)}</p>
          <p>شناسه کاربر {toPersianNumbers(request.teacher_id)}</p>
          <p>تاریخ درخواست {toPersianDate(request.created_at)}</p>
          {teacher?.national_code && <p>کد ملی {toPersianNumbers(teacher.national_code)}</p>}
          {teacher?.education && <p>تحصیلات {teacher.education}</p>}
          {request.request_message && <p>پیام مدرس {request.request_message}</p>}
          {request.admin_message && <p>پاسخ ادمین {request.admin_message}</p>}
        </div>

        {request.status === "pending" && (
          <div className="flex gap-3">
            <button
              type="button"
              disabled={isPending}
              onClick={() => mutate({ data: { id: request.id, status: "approved" } })}
              className="btn flex-1 bg-emerald-600 text-white disabled:opacity-60"
            >
              <FiCheck size={18} />
              تأیید
            </button>
            <button
              type="button"
              disabled={isPending}
              onClick={() => mutate({ data: { id: request.id, status: "rejected" } })}
              className="btn flex-1 bg-rose-600 text-white disabled:opacity-60"
            >
              <FiX size={18} />
              رد
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
