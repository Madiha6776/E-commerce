"use server";

import { getUserToken } from "@/next-auth/getUserToken";

export type ShippingAddress = {
  details: string;
  phone: string;
  city: string;
};

// الدفع كاش 
export async function cashOrder(cartId: string, shippingAddress: ShippingAddress) {
  const token = await getUserToken();
  if (!token) return { success: false, message: "Please login first" };

  try {
    const res = await fetch(`${process.env.NEXT_BASE_URL_V2}/orders/${cartId}`, {
      method: "POST",
      headers: { token, "Content-Type": "application/json" },
      body: JSON.stringify({ shippingAddress }),
    });
    const payload = await res.json();

    if (!res.ok) return { success: false, message: payload.message ?? "Something went wrong" };
    return { success: true, message: payload.message ?? "Order created" };
  } catch {
    return { success: false, message: "Network error, please try again" };
  }
}

// - الدفع أونلاين - Stripeبيرجّع رابط صفحة الدفع بتاعة // 
export async function onlineOrder(cartId: string, shippingAddress: ShippingAddress) {
  const token = await getUserToken();
  if (!token) return { success: false, message: "Please login first" };

  try {
    const res = await fetch(
      `${process.env.NEXT_BASE_URL_V1}/orders/checkout-session/${cartId}?url=${process.env.NEXTAUTH_URL}`,
      {
        method: "POST",
        headers: { token, "Content-Type": "application/json" },
        body: JSON.stringify({ shippingAddress }),
      }
    );
    const payload = await res.json();

    if (!res.ok) return { success: false, message: payload.message ?? "Something went wrong" };
    return { success: true, url: payload.session.url as string };
  } catch {
    return { success: false, message: "Network error, please try again" };
  }
}