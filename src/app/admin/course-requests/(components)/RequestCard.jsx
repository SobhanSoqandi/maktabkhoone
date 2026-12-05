"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import useMutationData from "@/app/(hooks)/useMutationData";
import { base_url } from "../../../../../data/info";
import { toPersianDate } from "@/app/Utils/date";
import { FiCheck, FiCheckCircle, FiClock, FiImage, FiX, FiXCircle } from "react-icons/fi";

export const statuses = {
  pending: {
    label: "در انتظار تأیید",
    Icon: FiClock,
    style: "bg-amber-50 text-amber-800",
  },
  approved: {
    label: "تأیید شده",
    Icon: FiCheckCircle,
    style: "bg-emerald-50 text-emerald-800",
  },
  rejected: {
    label: "رد شده",
    Icon: FiXCircle,
    style: "bg-rose-50 text-rose-800",
  },
};

export default function RequestCard({ request }) {
  const [imageError, setImageError] = useState(false);
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutationData(
    "teacher-requests/admin/review",
    "put",
    `review-course-${request.id}`,
    "درخواست بررسی شد",
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["course-publish-requests"] });
        queryClient.invalidateQueries({ queryKey: ["admin-courses"] });
      },
    },
  );

  const course = request.course;
  const bannerUrl = course?.banner
    ? new URL(course.banner, `${base_url}/`).href
    : null;
  const status = statuses[request.status];
  const StatusIcon = status?.Icon;

  return (
    <article dir="rtl" className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="relative flex aspect-video items-center justify-center bg-slate-100">
        {bannerUrl && !imageError ? (
          <Image
            src={bannerUrl}
            alt={course.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            unoptimized
            onError={() => setImageError(true)}
            className="object-cover"
          />
        ) : (
          <FiImage size={36} className="text-slate-400" aria-hidden="true" />
        )}
        {status && (
          <span className={`absolute right-4 top-4 flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${status.style}`}>
            <StatusIcon size={15} />
            {status.label}
          </span>
        )}
      </div>

      <div className="space-y-4 p-5">
        <div>
          <h2 className="font-bold text-slate-900">
            {course?.title || `دوره شماره ${request.course_id}`}
          </h2>
          {course?.description && (
            <p className="mt-2 line-clamp-2 text-sm text-slate-600">{course.description}</p>
          )}
        </div>

        <div className="space-y-1 text-sm text-slate-600">
          <p>شناسه درخواست {request.id}</p>
          <p>شناسه مدرس {request.teacher_id}</p>
          <p>تاریخ درخواست {toPersianDate(request.created_at)}</p>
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
