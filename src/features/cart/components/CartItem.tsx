"use client";

import Image from "next/image";
import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Check, Loader2, Minus, Plus, Trash2 } from "lucide-react";
import { removeFromCart, updateCartQuantity } from "../apis/cart.api";
import { CartProduct } from "../interfaces/cart.interface";

export default function CartItem({ item }: { item: CartProduct }) {
  const { product, count, price } = item;
  const queryClient = useQueryClient();

  const refreshCart = () => queryClient.invalidateQueries({ queryKey: ["cart"] });

  const update = useMutation({
    mutationFn: (newCount: number) => updateCartQuantity(product._id, newCount),
    onSuccess: (res) => {
      if (!res.success) return toast.error(res.message);
      refreshCart();
    },
  });

  const remove = useMutation({
    mutationFn: () => removeFromCart(product._id),
    onSuccess: (res) => {
      if (!res.success) return toast.error(res.message);
      toast.success("Item removed from cart");
      refreshCart();
    },
  });

  const busy = update.isPending || remove.isPending;

  return (
    <div className={`flex gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition ${busy ? "opacity-60" : ""}`}>
      {/* Image */}
      <div className="relative shrink-0">
        <Link
          href={`/productDetails/${product._id}`}
          className="relative block size-24 overflow-hidden rounded-xl border border-gray-100 bg-gray-50 sm:size-28"
        >
          <Image src={product.imageCover} alt={product.title} fill sizes="112px" className="object-contain p-2" />
        </Link>
        <span className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-0.5 whitespace-nowrap rounded-full bg-green-600 px-2 py-0.5 text-[10px] font-medium text-white">
          <Check className="size-3" /> In Stock
        </span>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col">
        <Link href={`/productDetails/${product._id}`} className="font-medium text-gray-900 hover:text-green-600">
          {product.title}
        </Link>

        <div className="mt-1.5 flex items-center gap-2 text-xs text-gray-500">
          <span className="rounded-full bg-green-50 px-2.5 py-0.5 text-green-700">{product.category?.name}</span>
          <span>·</span>
          <span>SKU: {product._id.slice(-6).toUpperCase()}</span>
        </div>

        <p className="mt-2 text-lg font-bold text-green-600">
          {price} EGP <span className="text-xs font-normal text-gray-400">per unit</span>
        </p>

        <div className="mt-auto flex items-end justify-between pt-2">
          {/* Quantity */}
          <div className="flex items-center gap-1 rounded-lg border border-gray-200 p-1">
            <button
              onClick={() => update.mutate(count - 1)}
              disabled={busy || count <= 1}
              className="grid size-7 place-items-center rounded-md text-gray-600 hover:bg-gray-100 disabled:opacity-40"
              aria-label="Decrease"
            >
              <Minus className="size-4" />
            </button>
            <span className="w-8 text-center font-semibold">
              {update.isPending ? <Loader2 className="mx-auto size-4 animate-spin" /> : count}
            </span>
            <button
              onClick={() => update.mutate(count + 1)}
              disabled={busy}
              className="grid size-7 place-items-center rounded-md bg-green-600 text-white hover:bg-green-700 disabled:opacity-40"
              aria-label="Increase"
            >
              <Plus className="size-4" />
            </button>
          </div>

          {/* Total + Delete */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs text-gray-400">Total</p>
              <p className="text-lg font-bold">
                {price * count}
                <span className="text-xs font-normal text-gray-400">EGP</span>
              </p>
            </div>
            <button
              onClick={() => remove.mutate()}
              disabled={busy}
              className="grid size-10 place-items-center rounded-lg border border-red-100 bg-red-50 text-red-500 hover:bg-red-100 disabled:opacity-40"
              aria-label="Remove item"
            >
              {remove.isPending ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}