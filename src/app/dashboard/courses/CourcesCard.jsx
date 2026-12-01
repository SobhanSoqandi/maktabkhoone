import Image from "next/image";
import {
  HiOutlinePlay,
  HiOutlineEllipsisHorizontal,
  HiOutlineClock,
  HiOutlineUser,
} from "react-icons/hi2";
import { base_url } from "../../../../data/info";
import Link from "next/link";
import { courseLevels } from "@/app/Utils/constants";

export default function CourcesCard({ course }) {
  const profile = course.teacher?.user?.student_profile;
  const teacherName =
    course.teacher_name ||
    [profile?.name, profile?.last_name].filter(Boolean).join(" ");

  const price = course.is_free
    ? "رایگان"
    : `${Number(course.price).toLocaleString("fa-IR")} تومان`;

  return (
    <div className="bg-white hover:shadow-lg p-5 border border-gray-200 rounded-3xl transition">
      <div className="flex gap-4">
        <Image
          unoptimized
          src={base_url + course.banner}
          alt={course.title}
          width={120}
          height={150}
          className="rounded-lg w-28 h-30 object-cover"
        />

        <div className="flex-1">
          <h2 className="font-bold text-gray-900 text-xl line-clamp-2 leading-9">
            {course.title}
          </h2>

          {teacherName && (
            <p className="flex items-center gap-1 mt-2 text-gray-500 text-sm">
              <HiOutlineUser className="text-lg" />
              {teacherName}
            </p>
          )}

          <div className="flex justify-between items-center mt-4">
            <span className="flex items-center gap-1 text-gray-500 text-sm">
              <HiOutlineClock className="text-lg" />
              {Number(course.course_hour).toLocaleString("fa-IR")} ساعت
            </span>
            <span className="badge">{courseLevels(course.course_level)}</span>
          </div>

          <p
            className={`mt-3 font-bold text-sm ${
              course.is_free ? "text-green-600" : "text-gray-900"
            }`}
          >
            {price}
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center mt-8">
        <div className="flex gap-3">
          <Link
            className="btn btn-primary"
            href={`/Home/courses/${course.id}/${course.slug}`}
          >
            ثبت امتیاز
          </Link>
        </div>

        <Link
          href={`/Home/courses/${course.id}/${course.slug}`}
          className="flex btn btn-success"
        >
          <HiOutlinePlay className="bg-white p-1 rounded-full text-teal-600 text-xl" />
          ادامه دوره
        </Link>
      </div>
    </div>
  );
}