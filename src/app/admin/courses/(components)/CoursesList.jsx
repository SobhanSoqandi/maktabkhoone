"use client";

import useGet from "@/app/(hooks)/useGet";
import Loading from "@/app/(components)/Loading";
import CourseCard from "./CourseCard";

export default function CoursesList() {
  const { data: courses = [], isLoading } = useGet("admin/course/courses", "admin-courses");

  if (isLoading) return <Loading lable="درحال بارگیری . . ." />;

  const published = courses.filter((c) => c.status === "published");

  if (published.length === 0) {
    return <p className="py-20 text-gray-500 text-center">دوره‌ای پیدا نشد</p>;
  }

  return (
    <div className="gap-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
      {published.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
