
"use client";

import useGet from "@/app/(hooks)/useGet";
import TeacherCard from "./TeacherCard";

export default function TeachersList() {
  const {
    data: teachers,
    isLoading,
    isError,
    error,
  } = useGet("teachers/", ["teachers"]);

  console.log("Admin teachers:", teachers);

  if (isLoading) {
    return <div>در حال دریافت اطلاعات مدرس‌ها...</div>;
  }

  if (isError) {
    return <div>خطا در دریافت اطلاعات: {error?.message}</div>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {teachers?.map((teacher) => (
        <TeacherCard key={teacher.id} teacher={teacher} />
      ))}
    </div>
  );
}
