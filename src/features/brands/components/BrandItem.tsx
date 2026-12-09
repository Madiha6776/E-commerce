import Image from "next/image";
import Link from "next/link";
import { BrandInterface } from "../interfaces/brand.interface";

export default function BrandItem({ brand }: { brand: BrandInterface }) {
  return (
    <div className="w-1/2 p-2.5 sm:w-1/3 md:w-1/4 lg:w-1/6">
      <Link
        href={`/brands/${brand._id}`}
        className="group block h-full rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg"
      >
        <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-50">
          <Image
            src={brand.image}
            alt={brand.name}
            fill
            sizes="(max-width: 640px) 50vw, 16vw"
            className="object-contain p-3 transition duration-300 group-hover:scale-105"
          />
        </div>
        <p className="mt-4 text-sm font-semibold text-gray-900 transition group-hover:text-purple-600">
          {brand.name}
        </p>
      </Link>
    </div>
  );
}