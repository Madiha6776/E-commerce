"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Heart, Loader2 } from "lucide-react";
import { addToWishlist, removeFromWishlist } from "../apis/wishlist.api";
import { useWishlist } from "../hooks/useWishlist";

interface Props {
  productId: string;
  variant?: "icon" | "full";
}

export default function WishlistBtn({ productId, variant = "icon" }: Props) {
  const { status } = useSession();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: wishlist = [] } = useWishlist();

  const isLiked = wishlist.some((p) => p._id === productId);

  const { mutate, isPending } = useMutation({
    mutationFn: () => (isLiked ? removeFromWishlist(productId) : addToWishlist(productId)),
    onSuccess: (res) => {
      if (!res.success) return toast.error(res.message);
      toast.success(isLiked ? "Removed from wishlist" : "Added to wishlist");
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
  });

  function handleClick() {
    if (status !== "authenticated") {
      toast.error("Please login first");
      router.push("/login");
      return;
    }
    mutate();
  }

  const icon = isPending ? (
    <Loader2 className="size-4 animate-spin" />
  ) : (
    <Heart className={`size-4 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
  );

  if (variant === "full") {
    return (
      <button
        onClick={handleClick}
        disabled={isPending}
        className={`flex flex-1 items-center justify-center gap-2 rounded-lg border py-3 text-sm font-medium transition ${
          isLiked ? "border-red-200 bg-red-50 text-red-600" : "border-gray-200 hover:border-green-600 hover:text-green-600"
        }`}
      >
        {icon} {isLiked ? "In Wishlist" : "Add to Wishlist"}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
      className="grid size-8 place-items-center rounded-full bg-white text-gray-500 shadow-sm ring-1 ring-gray-100 transition hover:text-red-500"
    >
      {icon}
    </button>
  );
}