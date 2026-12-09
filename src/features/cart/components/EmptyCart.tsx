import Link from "next/link";
import { ShoppingCart } from "lucide-react";

export default function EmptyCart() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <section className="flex w-full max-w-lg flex-col items-center rounded-3xl border border-gray-200 bg-white px-6 py-10 text-center shadow-sm">
        <span className="flex size-16 items-center justify-center rounded-2xl bg-green-50 text-green-600">
          <ShoppingCart aria-hidden="true" className="size-8" />
        </span>
        <h1 className="mt-6 text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-gray-500">
          Looks like you haven&apos;t added anything to your cart yet.
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-flex min-h-11 items-center justify-center rounded-xl bg-green-600 px-5 py-2.5 font-semibold text-white transition hover:bg-green-700"
        >
          Start Shopping
        </Link>
      </section>
    </main>
  );
}