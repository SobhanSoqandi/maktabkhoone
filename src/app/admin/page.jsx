"use client";

import Link from "next/link";
import { FiArrowUpLeft, FiBookOpen, FiClock, FiFileText, FiUserCheck } from "react-icons/fi";
import useGet from "@/app/(hooks)/useGet";
import { toPersianDate } from "@/app/Utils/date";
import { toPersianNumbers } from "@/app/Utils/toPersianNumbers";

export default function AdminDashboard() {
  const {
    data: courses = [],
    isLoading: coursesLoading,
    isError: coursesError,
  } = useGet("admin/course/courses", "admin-courses");
  const {
    data: courseRequests = [],
    isLoading: courseRequestsLoading,
    isError: courseRequestsError,
  } = useGet("teacher-requests/admin/all", "course-publish-requests", {
    params: { request_type: "publish_course" },
  });
  const {
    data: teacherRequests = [],
    isLoading: teacherRequestsLoading,
    isError: teacherRequestsError,
  } = useGet("teacher-requests/admin/all", "teacher-verify-requests", {
    params: { request_type: "verify_teacher" },
  });

  const pendingCourses = courseRequests.filter((request) => request.status === "pending");
  const pendingTeachers = teacherRequests.filter((request) => request.status === "pending");
  const recentRequests = [
    ...pendingCourses.map((request) => ({
      ...request,
      label: "انتشار دوره",
      title: request.course?.title || `دوره شماره ${request.course_id}`,
      href: "/admin/course-requests",
    })),
    ...pendingTeachers.map((request) => ({
      ...request,
      label: "تأیید مدرس",
      title: `مدرس شماره ${request.teacher_id}`,
      href: "/admin/teacher-requests",
    })),
  ]
    .sort((first, second) => new Date(second.created_at) - new Date(first.created_at))
    .slice(0, 5);

  const courseCounts = {
    published: courses.filter((course) => course.status === "published").length,
    draft: courses.filter((course) => course.status === "draft").length,
    archived: courses.filter((course) => course.status === "archived").length,
  };

  return (
    <div dir="rtl" className="mx-auto max-w-7xl space-y-8 pb-8">
      <h1 className="text-2xl font-bold text-slate-900">داشبورد ادمین</h1>

      <section className="space-y-4" aria-labelledby="pending-heading">
        <div className="flex items-center gap-2 text-slate-900">
          <FiClock size={20} aria-hidden="true" />
          <h2 id="pending-heading" className="text-lg font-bold">کارهای منتظر بررسی</h2>
        </div>

        {courseRequestsError || teacherRequestsError ? (
          <p className="rounded-2xl bg-white p-5 text-sm text-red-600">دریافت درخواست‌ها ناموفق بود.</p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/admin/course-requests" className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-blue-50 p-3 text-blue-700"><FiFileText size={22} /></span>
                  <span className="font-medium text-slate-700">درخواست انتشار دوره</span>
                </div>
                <span className="text-3xl font-bold text-slate-900">
                  {courseRequestsLoading ? "…" : toPersianNumbers(pendingCourses.length)}
                </span>
              </Link>
              <Link href="/admin/teacher-requests" className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-violet-50 p-3 text-violet-700"><FiUserCheck size={22} /></span>
                  <span className="font-medium text-slate-700">درخواست تأیید مدرس</span>
                </div>
                <span className="text-3xl font-bold text-slate-900">
                  {teacherRequestsLoading ? "…" : toPersianNumbers(pendingTeachers.length)}
                </span>
              </Link>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="border-b border-slate-100 px-5 py-4 font-semibold text-slate-800">درخواست‌های اخیر</div>
              {courseRequestsLoading || teacherRequestsLoading ? (
                <p className="p-5 text-sm text-slate-500">در حال دریافت درخواست‌ها...</p>
              ) : recentRequests.length === 0 ? (
                <p className="p-5 text-sm text-slate-500">درخواستی در انتظار بررسی نیست.</p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {recentRequests.map((request) => (
                    <li key={`${request.request_type}-${request.id}`}>
                      <Link href={request.href} className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-slate-50">
                        <div className="min-w-0">
                          <p className="font-medium text-slate-900">{request.title}</p>
                          <p className="mt-1 text-xs text-slate-500">
                            {request.label} · {toPersianDate(request.created_at)}
                          </p>
                        </div>
                        <FiArrowUpLeft size={18} className="shrink-0 text-slate-400" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
      </section>

      <section className="space-y-4" aria-labelledby="courses-heading">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-slate-900">
            <FiBookOpen size={20} aria-hidden="true" />
            <h2 id="courses-heading" className="text-lg font-bold">وضعیت دوره‌ها</h2>
          </div>
          <Link href="/admin/courses" className="text-sm font-medium text-blue-700 hover:underline">مشاهده دوره‌ها</Link>
        </div>

        {coursesError ? (
          <p className="rounded-2xl bg-white p-5 text-sm text-red-600">دریافت دوره‌ها ناموفق بود.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "کل دوره‌ها", count: courses.length },
              { label: "منتشرشده", count: courseCounts.published },
              { label: "پیش‌نویس", count: courseCounts.draft },
              { label: "بایگانی‌شده", count: courseCounts.archived },
            ].map(({ label, count }) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-3 text-3xl font-bold text-slate-900">
                  {coursesLoading ? "…" : toPersianNumbers(count)}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
