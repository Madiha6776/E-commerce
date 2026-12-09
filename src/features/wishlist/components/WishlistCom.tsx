"use client";

import Image from "next/image";
import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ArrowLeft, Heart, Loader2, Trash2 } from "lucide-react";
import Loading from "@/components/ui/Loading";
import AddToCartBtn from "@/features/cart/components/AddToCartBtn";
import { ProductInterface } from "@/features/Products/interfaces/product.interface";
import { useWishlist } from "../hooks/useWishlist";
import { removeFromWishlist } from "../apis/wishlist.api";

export default function WishlistCom() {
  const { data: items = [], isLoading } = useWishlist();

  if (isLoading) return <Loading />;

  return (
    <main>
      {/* Header */}
      <section className="border-b border-gray-100 bg-white">
        <div className="container mx-auto px-4 py-6">
          <nav className="mb-3 text-sm text-gray-500">
            <Link href="/" className="hover:text-green-600">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Wishlist</span>
          </nav>
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-red-50 text-red-500">
              <Heart className="size-5 fill-red-500" />
            </span>
            <div>
              <h1 className="text-2xl font-bold">My Wishlist</h1>
              <p className="text-sm text-gray-500">{items.length} items saved</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          {items.length === 0 ? (
            <div className="mx-auto flex max-w-lg flex-col items-center rounded-3xl border border-gray-200 bg-white px-6 py-12 text-center">
              <span className="grid size-16 place-items-center rounded-2xl bg-red-50 text-red-500">
                <Heart className="size-8" />
              </span>
              <h2 className="mt-5 text-xl font-bold">Your wishlist is empty</h2>
              <p className="mt-2 text-gray-500">Save items you love by tapping the heart icon.</p>
              <Link href="/shop" className="mt-6 rounded-xl bg-green-600 px-5 py-2.5 font-semibold text-white hover:bg-green-700">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              {/* Table head */}
              <div className="hidden grid-cols-12 gap-4 border-b border-gray-100 bg-gray-50 px-6 py-4 text-sm text-gray-500 md:grid">
                <span className="col-span-6">Product</span>
                <span className="col-span-2 text-center">Price</span>
                <span className="col-span-2 text-center">Status</span>
                <span className="col-span-2 text-center">Actions</span>
              </div>

              {items.map((product) => (
                <WishlistRow key={product._id} product={product} />
              ))}
            </div>
          )}

          <Link href="/shop" className="mt-6 inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-green-600">
            <ArrowLeft className="size-4" /> Continue Shopping
          </Link>
        </div>
      </section>
    </main>
  );
}

function WishlistRow({ product }: { product: ProductInterface }) {
  const queryClient = useQueryClient();
  const hasDiscount = !!product.priceAfterDiscount && product.priceAfterDiscount < product.price;
  const inStock = product.quantity > 0;

  const remove = useMutation({
    mutationFn: () => removeFromWishlist(product._id),
    onSuccess: (res) => {
      if (!res.success) return toast.error(res.message);
      toast.success("Removed from wishlist");
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
  });

  return (
    <div className={`grid grid-cols-1 items-center gap-4 border-b border-gray-100 px-6 py-5 last:border-0 md:grid-cols-12 ${remove.isPending ? "opacity-50" : ""}`}>
      {/* Product */}
      <Link href={`/productDetails/${product._id}`} className="flex items-center gap-4 md:col-span-6">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
          <Image src={product.imageCover} alt={product.title} fill sizes="64px" className="object-contain p-1" />
        </div>
        <div>
          <p className="font-medium hover:text-green-600">{product.title}</p>
          <p className="text-sm text-gray-400">{product.category?.name}</p>
        </div>
      </Link>

      {/* Price */}
      <div className="md:col-span-2 md:text-center">
        <p className="font-semibold">{(hasDiscount ? product.priceAfterDiscount! : product.price).toLocaleString()} EGP</p>
        {hasDiscount && <p className="text-xs text-gray-400 line-through">{product.price.toLocaleString()} EGP</p>}
      </div>

      {/* Status */}
      <div className="md:col-span-2 md:text-center">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs ${
            inStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
          }`}
        >
          <span className={`size-1.5 rounded-full ${inStock ? "bg-green-600" : "bg-red-500"}`} />
          {inStock ? "In Stock" : "Out of Stock"}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 md:col-span-2 md:justify-center">
        <div className="w-32">
          <AddToCartBtn productId={product._id} variant="full" />
        </div>
        <button
          onClick={() => remove.mutate()}
          disabled={remove.isPending}
          aria-label="Remove"
          className="grid size-11 shrink-0 place-items-center rounded-lg border border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-500"
        >
          {remove.isPending ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
        </button>
      </div>
    </div>
  );
}