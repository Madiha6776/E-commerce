import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  currentPage: number;
  numberOfPages: number;
  searchParams: Record<string, string | undefined>;
}

export default function Pagination({ currentPage, numberOfPages, searchParams }: Props) {
  if (numberOfPages <= 1) return null;

  // بيعمل لينك لصفحة معيّنة ويحافظ على السيرش والترتيب
  const href = (page: number) => {
    const params = new URLSearchParams();
    Object.entries(searchParams).forEach(([k, v]) => v && params.set(k, v));
    params.set("page", String(page));
    return `/shop?${params.toString()}`;
  };

  const base = "grid size-10 place-items-center rounded-lg border text-sm font-medium transition";

  return (
    <nav className="mt-10 flex items-center justify-center gap-2">
      {currentPage > 1 && (
        <Link href={href(currentPage - 1)} className={`${base} border-gray-200 bg-white hover:border-green-600`} aria-label="Previous">
          <ChevronLeft className="size-4" />
        </Link>
      )}

      {Array.from({ length: numberOfPages }, (_, i) => i + 1).map((page) => (
        <Link
          key={page}
          href={href(page)}
          className={
            page === currentPage
              ? `${base} border-green-600 bg-green-600 text-white`
              : `${base} border-gray-200 bg-white hover:border-green-600 hover:text-green-600`
          }
        >
          {page}
        </Link>
      ))}

      {currentPage < numberOfPages && (
        <Link href={href(currentPage + 1)} className={`${base} border-gray-200 bg-white hover:border-green-600`} aria-label="Next">
          <ChevronRight className="size-4" />
        </Link>
      )}
    </nav>
  );
}
