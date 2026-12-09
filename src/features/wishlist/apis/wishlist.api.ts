"use server";

import { getUserToken } from "@/next-auth/getUserToken";

const WISHLIST_URL = `${process.env.NEXT_BASE_URL_V1}/wishlist`;

async function wishlistRequest(path: string, method: string, body?: object) {
  const token = await getUserToken();
  if (!token) return { success: false, message: "Please login first" };

  try {
    const res = await fetch(`${WISHLIST_URL}${path}`, {
      method,
      headers: { token, "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
    const payload = await res.json();

    if (!res.ok) return { success: false, message: payload.message ?? "Something went wrong" };
    return { success: true, message: payload.message ?? "Done" };
  } catch {
    return { success: false, message: "Network error, please try again" };
  }
}

// POST /wishlist
export async function addToWishlist(productId: string) {
  return wishlistRequest("", "POST", { productId });
}

// DELETE /wishlist/:productId
export async function removeFromWishlist(productId: string) {
  return wishlistRequest(`/${productId}`, "DELETE");
}