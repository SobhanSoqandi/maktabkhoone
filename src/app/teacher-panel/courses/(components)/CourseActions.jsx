"use client";

import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { useQueryClient } from "@tanstack/react-query";
import useMutationData from "@/app/(hooks)/useMutationData";

function SecondaryLink({ href, label, icon: Icon }) {
  return (
    <Link
      href={href}
      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:flex-none sm:px-4 sm:py-2.5 sm:text-sm"
    >
      <span>{label}</span>
      <Icon size={15} className="shrink-0 text-slate-400" />
    </Link>
  );
}

export function CourseActions({ courseId, status, publicationPending = false }) {
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutationData(
    `teacher-requests/publish/${courseId}`,
    "post",
    `publish-course-${courseId}`,
    "درخواست انتشار دوره ثبت شد",
    {
      onSuccess: ({ data: request }) => {
        queryClient.setQueryData(["teacher-requests"], (current = []) => [
          ...current,
          request,
        ]);
        queryClient.invalidateQueries({ queryKey: ["teacher-requests"] });
      },
    },
  );
  const detailHref = `/teacher-panel/courses/${courseId}`;
  const canRequestPublication = status === "draft" || status === "in-progress";

  return (
    <div className="flex flex-wrap items-stretch gap-2 sm:items-center sm:gap-2.5">
      <SecondaryLink href={`${detailHref}/detail`} label="اطلاعات دوره" icon={FiArrowLeft} />
      <SecondaryLink href={`${detailHref}/chapters`} label="مشاهده فصل‌ها" icon={FiArrowLeft} />
      {canRequestPublication && (
        <button
          type="button"
          onClick={() => mutate()}
          disabled={isPending || publicationPending}
          className="btn btn-primary flex-1 bg-teal-600 text-xs font-semibold text-nowrap transition-colors hover:bg-teal-500 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
        >
          {isPending
            ? "در حال ارسال..."
            : publicationPending
              ? "در انتظار بررسی"
              : "درخواست انتشار"}
        </button>
      )}
    </div>
  );
}
