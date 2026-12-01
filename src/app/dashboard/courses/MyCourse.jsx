
"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/app/(hooks)/useAuth";
import CourcesCard from "./CourcesCard";
import useGet from "@/app/(hooks)/useGet";
import Loading from "@/app/(components)/Loading";

export default function MyCourse() {
  const { user, isLoggedIn, loading } = useAuth();
  const searchParams = useSearchParams();

  const search = (searchParams.get("search") || "").trim().toLowerCase();
  const category = searchParams.get("category") || "";

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGet(
    "course/me/courses",
    ["mycourse", user?.id],
    {
      enabled: !loading && isLoggedIn && !!user?.id,
    }
  );

  const courses = useMemo(() => {
    if (!Array.isArray(data)) return [];

    return data.filter((course) => {
      const matchesSearch =
        !search ||
        course.title?.toLowerCase().includes(search);

      const matchesCategory =
        !category ||
        String(course.category_id) === category;

      return matchesSearch && matchesCategory;
    });
  }, [data, search, category]);

  if (loading || (isLoggedIn && isLoading)) {
    return <Loading />;
  }

  if (!isLoggedIn) {
    return null;
  }

  if (isError || !Array.isArray(data)) {
    return (
      <div
        role="alert"
        className="flex flex-wrap items-center gap-3 text-red-700"
      >
        <span>دریافت دوره‌های شما ممکن نشد.</span>

        <button
          type="button"
          className="underline underline-offset-4 hover:text-red-900"
          onClick={() => refetch()}
        >
          تلاش دوباره
        </button>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <p className="py-10 text-center text-gray-500">
        هنوز دوره‌ای در حساب شما ثبت نشده است.
      </p>
    );
  }

  if (courses.length === 0) {
    return (
      <p className="py-10 text-center text-gray-500">
        دوره‌ای با این مشخصات پیدا نشد.
      </p>
    );
  }

  return (
    <div className="grid w-full gap-6 lg:grid-cols-2">
      {courses.map((course) => (
        <CourcesCard
          key={course.id}
          course={course}
        />
      ))}
    </div>
  );
}
