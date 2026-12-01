
import Link from "next/link";
import {
  FiArrowRight,
  FiPlus,
  FiSave,
  FiVideo,
} from "react-icons/fi";

export function UnitsSidebar({ backHref, addHref, canSave, onSave }) {
  return (
    <aside className="flex w-full flex-col gap-4 lg:sticky lg:top-6 lg:w-64 lg:min-h-[400px] lg:justify-between">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-5">
          <h3 className="text-sm font-bold text-slate-800">
            مدیریت جلسات
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            مدیریت و سازمان‌دهی جلسات فصل
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Link
            href={backHref}
            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-slate-500 transition-all hover:bg-slate-50 hover:text-blue-600"
          >
            <FiArrowRight size={17} />
            <span>بازگشت به لیست فصل‌ها</span>
          </Link>

          <Link
            href={addHref}
            className="flex items-center justify-between gap-3 rounded-lg border border-blue-100 bg-blue-50/60 px-4 py-3.5 text-sm font-semibold text-blue-700 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50"
          >
            <span>افزودن جلسه ویدئویی</span>
            <FiPlus size={19} />
          </Link>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-center gap-2 text-slate-500">
          <FiVideo size={17} />
          <span className="text-xs font-medium">
            مدیریت تغییرات جلسات
          </span>
        </div>

        <button
          type="button"
          onClick={onSave}
          disabled={!canSave}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3.5 text-sm font-semibold text-white shadow-sm shadow-blue-100 transition-all duration-200 hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
        >
          <FiSave size={17} />
          ذخیره تغییرات
        </button>

        {!canSave && (
          <p className="mt-3 text-center text-xs text-slate-400">
            تغییری برای ذخیره وجود ندارد.
          </p>
        )}
      </div>
    </aside>
  );
}
