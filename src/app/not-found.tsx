import Link from "next/link";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <span className="grid size-20 place-items-center rounded-full bg-green-50 text-green-600">
        <SearchX className="size-10" />
      </span>

      <h1 className="mt-6 text-6xl font-bold text-green-600">404</h1>
      <h2 className="mt-2 text-2xl font-semibold">Page Not Found</h2>
      <p className="mt-2 max-w-md text-gray-500">
        Sorry, the page you are looking for doesn&apos;t exist or has been moved.
      </p>

      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="rounded-lg bg-green-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
        >
          Back to Home
        </Link>
        <Link
          href="/shop"
          className="rounded-lg border border-green-600 px-6 py-2.5 text-sm font-semibold text-green-600 hover:bg-green-50"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}