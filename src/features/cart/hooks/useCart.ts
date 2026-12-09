"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { CartResponse } from "../interfaces/cart.interface";

export function useCart() {
  const { status } = useSession();

  return useQuery({
    queryKey: ["cart"],
    queryFn: async (): Promise<CartResponse | null> => {
      const res = await fetch("/api/cart");

      // يوزر جديد لسه ماعندوش عربة: الـ API بيرجّع 404
      if (res.status === 404) return null;

      const data = await res.json();
      if (!res.ok) throw new Error(data.payload?.message ?? data.message ?? "Failed to load cart");

      return data.payload;
    },
    enabled: status === "authenticated",
  });
}