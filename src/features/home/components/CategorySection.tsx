import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getHomeCategories } from "../apis/home.api";

export default async function CategorySection() {
  const categories = await getHomeCategories();

  return (
    <section>
      <SectionTitle first="Shop By" second="Category" href="/categories" linkText="View All Categories" />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {categories.map((cat) => (
          <Link
            key={cat._id}
            href={`/categories/${cat._id}`}
            className="group flex flex-col items-center rounded-xl border border-gray-100 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-green-600 hover:shadow-md"
          >
            <div className="relative size-16 overflow-hidden rounded-full bg-gray-100">
              <Image src={cat.image} alt={cat.name} fill sizes="64px" className="object-cover transition group-hover:scale-110" />
            </div>
            <p className="mt-3 text-sm group-hover:text-green-600">{cat.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function SectionTitle({
  first,
  second,
  href,
  linkText = "View All",
}: {
  first: string;
  second: string;
  href?: string;
  linkText?: string;
}) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h2 className="border-l-4 border-green-600 pl-3 text-2xl font-bold">
        {first} <span className="text-green-600">{second}</span>
      </h2>
      {href && (
        <Link href={href} className="flex items-center gap-1 text-sm text-green-600 hover:underline">
          {linkText} <ArrowRight className="size-4" />
        </Link>
      )}
    </div>
  );
}