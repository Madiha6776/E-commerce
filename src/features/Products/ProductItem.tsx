import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, Plus, RefreshCw } from "lucide-react";
import { ProductInterface } from "./interfaces/product.interface";
import { calcRate } from "@/utils/calc-rate";
import AddToCartBtn from "@/features/cart/components/AddToCartBtn";
import WishlistBtn from "@/features/wishlist/components/WishlistBtn";

export default function ProductItem({ prod }: { prod: ProductInterface }) {
  const hasDiscount = !!prod.priceAfterDiscount && prod.priceAfterDiscount < prod.price;
  const finalPrice = hasDiscount ? prod.priceAfterDiscount! : prod.price;
  const discountPercent = hasDiscount
    ? Math.round(((prod.price - finalPrice) / prod.price) * 100)
    : 0;

  return (
    <div className="w-full p-2 sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5">
      <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
        {/* Discount badge */}
        {hasDiscount && (
          <span className="absolute left-3 top-3 z-10 rounded-md bg-red-500 px-2 py-0.5 text-xs font-semibold text-white">
            -{discountPercent}%
          </span>
        )}

        {/* Side actions */}
        <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
                 <WishlistBtn productId={prod._id} />
          <button
            aria-label="Compare"
            className="grid size-8 place-items-center rounded-full bg-white text-gray-500 shadow-sm ring-1 ring-gray-100 transition hover:text-green-600"
          >
            <RefreshCw className="size-4" />
          </button>
          <Link
            href={`/productDetails/${prod._id}`}
            aria-label="Quick view"
            className="grid size-8 place-items-center rounded-full bg-white text-gray-500 shadow-sm ring-1 ring-gray-100 transition hover:text-green-600"
          >
            <Eye className="size-4" />
          </Link>
        </div>

        {/* Image */}
        <Link href={`/productDetails/${prod._id}`} className="relative block aspect-square bg-gray-50">
          <Image
            src={prod.imageCover}
            alt={prod.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
            className="object-contain p-4 transition duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Info */}
        <div className="flex flex-1 flex-col p-4">
          <p className="text-xs text-gray-500">{prod.category.name}</p>

          <Link href={`/productDetails/${prod._id}`}>
            <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold text-gray-800 transition hover:text-green-600">
              {prod.title}
            </h3>
          </Link>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-1">
            {calcRate(prod.ratingsAverage)}
            <span className="ml-1 text-xs text-gray-500">
              {prod.ratingsAverage} ({prod.ratingsQuantity})
            </span>
          </div>

          {/* Price + Add */}
          <div className="mt-auto flex items-center justify-between pt-3">
            <div className="flex items-baseline gap-2">
              <span
                className={
                  hasDiscount
                    ? "text-base font-bold text-green-600"
                    : "text-base font-bold text-gray-900"
                }
              >
                {finalPrice} EGP
              </span>
              {hasDiscount && (
                <span className="text-xs text-gray-400 line-through">
                  {prod.price} EGP
                </span>
              )}
            </div>
            <AddToCartBtn productId={prod._id} />
          </div>
        </div>
      </div>
    </div>
  );
}