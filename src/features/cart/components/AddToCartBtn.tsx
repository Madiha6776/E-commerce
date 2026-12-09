"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Loader2, Plus, ShoppingCart } from "lucide-react";
import { addToCart, updateCartQuantity } from "../apis/cart.api";

interface Props {
  productId: string;
  variant?: "icon" | "full";
  count?: number;
}

export default function AddToCartBtn({ productId, variant = "icon", count = 1 }: Props) {
  const { status } = useSession();
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      const res = await addToCart(productId);
      if (res.success && count > 1) {
        const updated = await updateCartQuantity(productId, count);
        return { ...updated, message: res.message };
      }
      return res;
    },
    onSuccess: (res) => {
      if (!res.success) return toast.error(res.message);
      toast.success(res.message);
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  function handleAdd() {
    if (status !== "authenticated") {
      toast.error("Please login first");
      router.push("/login");
      return;
    }
    mutate();
  }

  if (variant === "full") {
    return (
      <button
        onClick={handleAdd}
        disabled={isPending}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 py-3 text-sm font-semibold text-white shadow-md shadow-green-600/30 hover:bg-green-700 disabled:opacity-60"
      >
        {isPending ? <Loader2 className="size-4 animate-spin" /> : <ShoppingCart className="size-4" />}
        Add to Cart
      </button>
    );
  }

  return (
    <button
      onClick={handleAdd}
      disabled={isPending}
      aria-label="Add to cart"
      className="grid size-9 shrink-0 place-items-center rounded-full bg-green-600 text-white shadow transition hover:scale-110 hover:bg-green-700 disabled:opacity-60"
    >
      {isPending ? <Loader2 className="size-5 animate-spin" /> : <Plus className="size-5" />}
    </button>
  );
}