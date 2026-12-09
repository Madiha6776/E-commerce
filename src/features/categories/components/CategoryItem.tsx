import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategoryInterface } from "../interfaces/category.interface";

export default function CategoryItem({ cat }: { cat: CategoryInterface }) {
  return (
    <div className="w-1/2 p-2.5 sm:w-1/3 md:w-1/4 lg:w-1/5">
      <Link
        href={`/categories/${cat._id}`}
        className="group block h-full rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-lg"
      >
        <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-50">
          <Image
            src={cat.image}
            alt={cat.name}
            fill
            sizes="(max-width: 640px) 50vw, 20vw"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        </div>

        <p className="mt-4 font-semibold text-gray-900 transition group-hover:text-green-600">{cat.name}</p>

        <span className="mt-1 inline-flex items-center gap-1 text-xs text-green-600 opacity-0 transition group-hover:opacity-100">
          View Subcategories <ArrowRight className="size-3" />
        </span>
      </Link>
    </div>
  );
}