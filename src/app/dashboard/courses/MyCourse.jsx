"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import CourcesCard from "./CourcesCard";
import useGet from "@/app/(hooks)/useGet";
import Loading from "@/app/(components)/Loading";

export default function MyCourse() {
  const searchParams = useSearchParams();
  const search = (searchParams.get("search") || "").trim().toLowerCase();
  const category = searchParams.get("category") || "";

  const { data: my_courses, isLoading } = useGet("course/me/courses", [
    "mycourse",
  ]);

  const courses = useMemo(() => {
    console.log("category:", category, "first course:", my_courses?.[0]);
    return (my_courses || []).filter(
      (c) =>
        (!search || c.title?.toLowerCase().includes(search)) &&
        (!category || String(c.category_id) === category)
    );
  }, [my_courses, search, category]);

  if (isLoading) return <Loading />;

  if (!courses.length)
    return <p className="py-10 text-center text-gray-500">دوره‌ای پیدا نشد</p>;

  return (
    <div className="gap-6 grid lg:grid-cols-2 w-full">
      {courses.map((course) => (
        <CourcesCard key={course.id} course={course} />
      ))}
    </div>
  );
}