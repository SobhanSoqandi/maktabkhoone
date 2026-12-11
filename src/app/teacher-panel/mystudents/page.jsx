"use client";

import MyCourseCard from "./(components)/MyCourseCard";
import useGet from "@/app/(hooks)/useGet";
import { useAuth } from "@/context/AuthContext";

function Page() {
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
  const {
    data: students,
    isLoading: studentsLoading,
    isError: studentsError,
    refetch: refetchStudents,
  } = useGet("access/teacher/me/students", ["teacher-students", user?.id], { enabled });
  const publishedCourses = Array.isArray(courses)
    ? courses.filter((course) => course.status === "published")
    : [];

  const studentCounts = new Map();
  if (Array.isArray(students)) {
    for (const student of students) {
      studentCounts.set(student.course_id, (studentCounts.get(student.course_id) || 0) + 1);
    }
  }

  return (
    <div className="p-6 space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-800">دانش‌آموزان من</h2>
        <p className="text-sm text-gray-400 mt-2">
          برای مشاهده دانش‌آموزان، یک دوره را انتخاب کنید
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {loading || (enabled && (coursesLoading || studentsLoading)) ? (
          <p className="py-10 text-center text-gray-500">در حال دریافت دانش‌آموزان...</p>
        ) : !isLoggedIn ? (
          <p className="py-10 text-center text-gray-500">برای مشاهده دانش‌آموزان وارد حساب خود شوید.</p>
        ) : coursesError || studentsError || !Array.isArray(courses) || !Array.isArray(students) ? (
          <div role="alert" className="py-10 text-center text-red-600">
            <p>دریافت اطلاعات دانش‌آموزان ممکن نشد.</p>
            <button type="button" className="mt-3 cursor-pointer underline" onClick={() => {
              refetchCourses();
              refetchStudents();
            }}>تلاش دوباره</button>
          </div>
        ) : publishedCourses.length === 0 ? (
          <p className="py-10 text-center text-gray-500">هنوز دورهٔ منتشرشده‌ای ندارید.</p>
        ) : (
          publishedCourses.map((course) => (
            <MyCourseCard
              key={course.id}
              course={course}
              studentsCount={studentCounts.get(course.id) || 0}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Page;
