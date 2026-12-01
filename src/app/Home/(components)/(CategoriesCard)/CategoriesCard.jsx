import Link from "next/link";
import { base_url } from "@/../data/info";

export default function CategoriesCard({ categories = [] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex items-center gap-3">
        <div className="my-8 h-7 w-1.5 rounded-full bg-blue-500" />

        <h2 className="text-2xl font-bold text-gray-900">
          دسته بندی های منتخب
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-8">
        {categories.map((item) => (
          <Link
            key={item.id}
            href={`/categories/${item.slug}`}
            className="group flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl"
          >
            <div className="flex h-20 w-20 items-center justify-center text-4xl transition-all duration-300 group-hover:scale-110">
              {item.icon ? (
                <img
                  src={base_url + item.icon}
                  alt={item.title}
                  className="h-full w-full object-contain"
                />
              ) : (
                "📚"
              )}
            </div>

            <h3 className="text-center text-sm text-gray-600 transition-colors group-hover:text-blue-600">
              {item.title}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}