"use client";

import { useState } from "react";
import { Heart, Minus, Plus, Share2, Zap } from "lucide-react";
import AddToCartBtn from "@/features/cart/components/AddToCartBtn";
import WishlistBtn from "@/features/wishlist/components/WishlistBtn";

export default function ProductActions({
  productId,
  price,
  quantity,
}: {
  productId: string;
  price: number;
  quantity: number;
}) {
  const [count, setCount] = useState(1);

  return (
    <div className="space-y-4">
      {/* Quantity */}
      <div>
        <p className="mb-2 text-sm text-gray-600">Quantity</p>
        <div className="flex items-center gap-4">
          <div className="flex items-center rounded-lg border border-gray-200">
            <button
              onClick={() => setCount((c) => Math.max(1, c - 1))}
              disabled={count <= 1}
              className="grid size-10 place-items-center text-gray-500 hover:text-green-600 disabled:opacity-40"
            >
              <Minus className="size-4" />
            </button>
            <span className="w-10 text-center font-medium">{count}</span>
            <button
              onClick={() => setCount((c) => Math.min(quantity, c + 1))}
              disabled={count >= quantity}
              className="grid size-10 place-items-center text-gray-500 hover:text-green-600 disabled:opacity-40"
            >
              <Plus className="size-4" />
            </button>
          </div>
          <span className="text-sm text-gray-500">{quantity} available</span>
        </div>
      </div>

      {/* Total */}
      <div className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3">
        <span className="text-sm text-gray-600">Total Price:</span>
        <span className="text-xl font-bold text-green-600">{(price * count).toFixed(2)} EGP</span>
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <AddToCartBtn productId={productId} variant="full" count={count} />
        <button className="flex items-center justify-center gap-2 rounded-lg bg-gray-900 py-3 text-sm font-semibold text-white hover:bg-gray-800">
          <Zap className="size-4" /> Buy Now
        </button>
      </div>

      <div className="flex gap-3">
               <WishlistBtn productId={productId} variant="full" />
        <button className="grid size-12 place-items-center rounded-lg border border-gray-200 hover:border-green-600 hover:text-green-600">
          <Share2 className="size-4" />
        </button>
      </div>
    </div>
  );
}