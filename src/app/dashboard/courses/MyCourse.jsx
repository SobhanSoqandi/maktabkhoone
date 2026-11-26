"use client";

import CourcesCard from "./CourcesCard";
import useGet from "@/app/(hooks)/useGet";
import { useAuth } from "@/context/AuthContext";
import Loading from "@/app/(components)/Loading";

export default function MyCourse() {
  const { user, isLoggedIn, loading } = useAuth();
  const { data, isLoading, isError, refetch } = useGet(
    "course/me/courses",
    ["mycourse", user?.id],
    { enabled: !loading && isLoggedIn },
  );

  if (loading || isLoading) return <Loading />;
  if (!isLoggedIn) return null;
  if (isError || !Array.isArray(data)) {
    return (
      <div role="alert" className="flex flex-wrap items-center gap-3 text-red-700">
        دریافت دوره‌های شما ممکن نشد.
        <button type="button" className="underline" onClick={() => refetch()}>
          تلاش دوباره
        </button>
      </div>
    );
  }
  if (data.length === 0) return <p>هنوز دوره‌ای در حساب شما ثبت نشده است.</p>;

  return (
    <div className="grid w-full gap-6 lg:grid-cols-2">
      {data.map((course) => (
        <CourcesCard key={course.id} course={course} />
      ))}
    </div>
  );
}
