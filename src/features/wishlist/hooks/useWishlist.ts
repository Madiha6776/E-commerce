"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { ProductInterface } from "@/features/Products/interfaces/product.interface";

export function useWishlist() {
  const { status } = useSession();

  return useQuery({
    queryKey: ["wishlist"],
    queryFn: async (): Promise<ProductInterface[]> => {
      const res = await fetch("/api/wishlist");
      const data = await res.json();
      if (!res.ok) throw new Error(data.payload?.message ?? data.message ?? "Failed to load wishlist");
      return data.payload.data;
    },
    enabled: status === "authenticated",
  });
}
