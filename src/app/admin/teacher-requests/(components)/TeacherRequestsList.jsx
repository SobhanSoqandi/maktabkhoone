"use client";

import useGet from "@/app/(hooks)/useGet";
import TeacherRequestCard from "./TeacherRequestCard";

export default function TeacherRequestsList() {
  const {
    data: requests = [],
    isLoading: requestsLoading,
    isError: requestsError,
  } = useGet("teacher-requests/admin/all", "teacher-verify-requests", {
    params: { request_type: "verify_teacher" },
  });
  const {
    data: teachers = [],
    isLoading: teachersLoading,
    isError: teachersError,
  } = useGet("teachers/", "teachers");

  if (requestsLoading || teachersLoading) {
    return <p className="py-16 text-center text-slate-500">در حال دریافت درخواست‌ها...</p>;
  }

  if (requestsError || teachersError) {
    return <p className="py-16 text-center text-red-600">دریافت درخواست‌های مدرس ناموفق بود.</p>;
  }

  if (requests.length === 0) {
    return <p className="py-16 text-center text-slate-500">درخواستی ثبت نشده است.</p>;
  }

  const teachersByUserId = new Map(
    teachers.map((teacher) => [teacher.user_id, teacher]),
  );

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {requests.map((request) => (
        <TeacherRequestCard
          key={request.id}
          request={request}
          teacher={teachersByUserId.get(request.teacher_id)}
        />
      ))}
    </div>
  );
}
