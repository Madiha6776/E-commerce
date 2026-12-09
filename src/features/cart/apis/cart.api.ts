"use server";

import { getUserToken } from "@/next-auth/getUserToken";
import { CartResponse } from "../interfaces/cart.interface";

const CART_URL = `${process.env.NEXT_BASE_URL_V2}/cart`;

// فانكشن مشتركة بتبعت الـ request ومعاه الـ token
async function cartRequest(path: string, method: string, body?: object) {
  const token = await getUserToken();
  if (!token) return { success: false, message: "Please login first" };

  try {
    const res = await fetch(`${CART_URL}${path}`, {
      method,
      headers: {
        token,
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });

    const payload = await res.json();

    if (!res.ok)
      return {
        success: false,
        message: payload.message ?? "Something went wrong",
      };
 
    return {
      success: true,
      message: payload.message ?? "Done",
      data: payload as CartResponse,
    };
  } catch {
    return { success: false, message: "Network error, please try again" };
  }
}

// POST /cart
export async function addToCart(productId: string) {
  return cartRequest("", "POST", { productId });
}

// PUT /cart/:productId
export async function updateCartQuantity(productId: string, count: number) {
  return cartRequest(`/${productId}`, "PUT", { count });
}

// DELETE /cart/:productId
export async function removeFromCart(productId: string) {
  return cartRequest(`/${productId}`, "DELETE");
}

// DELETE /cart
export async function clearCart() {
  return cartRequest("", "DELETE");
}
