"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import MyStudentCard from "../(components)/MyStudentCard";
import useGet from "@/app/(hooks)/useGet";
import { useAuth } from "@/context/AuthContext";
import { useParams } from "next/navigation";

function Page() {
  const { courseId: routeCourseId } = useParams();
  const courseId = Number(routeCourseId);
  const validCourseId = Number.isInteger(courseId) && courseId > 0;
  const { user, isLoggedIn, loading } = useAuth();
  const enabled = !loading && isLoggedIn;
  const {
    data: courses,
    isLoading: coursesLoading,
    isError: coursesError,
    refetch: refetchCourses,
  } = useGet("course/teacher/me", ["teacher-student-courses", user?.id], {
    enabled,
    params: { status: "published" },
  });
  const course = Array.isArray(courses)
    ? courses.find((item) => item.id === courseId && item.status === "published")
    : null;
  const {
    data: students,
    isLoading: studentsLoading,
    isError: studentsError,
    refetch: refetchStudents,
  } = useGet(
    "access/teacher/me/students",
    ["teacher-students", user?.id, courseId],
    { enabled: enabled && validCourseId && !!course, params: { course_id: courseId } },
  );

  return (
    <div className="p-6 space-y-5">
      <div>
        <Link
          href="/teacher-panel/mystudents"
          className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-blue-600 transition-colors"
        >
          <FiArrowRight />
          بازگشت به دوره‌ها
        </Link>
        <h2 className="text-xl font-bold text-gray-800 mt-3">
          {course?.title || "دانش‌آموزان دوره"}
        </h2>
        <p className="text-sm text-gray-400 mt-2">
          دانش‌آموزانی که این دوره را تهیه کرده‌اند
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {loading || (enabled && validCourseId && (coursesLoading || (course && studentsLoading))) ? (
          <p className="text-sm text-gray-400 text-center py-10">در حال دریافت دانش‌آموزان...</p>
        ) : !isLoggedIn ? (
          <p className="text-sm text-gray-400 text-center py-10">برای مشاهده دانش‌آموزان وارد حساب خود شوید.</p>
        ) : coursesError || studentsError || !Array.isArray(courses) || (course && !Array.isArray(students)) ? (
          <div role="alert" className="text-sm text-red-600 text-center py-10">
            <p>دریافت دانش‌آموزان این دوره ممکن نشد.</p>
            <button type="button" className="mt-3 cursor-pointer underline" onClick={() => {
              refetchCourses();
              refetchStudents();
            }}>تلاش دوباره</button>
          </div>
        ) : !validCourseId || !course ? (
          <p className="text-sm text-gray-400 text-center py-10">دورهٔ منتشرشده‌ای با این شناسه پیدا نشد.</p>
        ) : students.length ? (
          students.map((student) => (
            <MyStudentCard key={student.id} student={student} />
          ))
        ) : (
          <p className="text-sm text-gray-400 text-center py-10">
            هنوز دانش‌آموزی برای این دوره ثبت نشده است
          </p>
        )}
      </div>
    </div>
  );
}

export default Page;
