import { getUserId } from "@/next-auth/getUserId";
import { Order } from "../interfaces/order.interface";

export async function getUserOrders(): Promise<Order[]> {
  const userId = await getUserId();
  if (!userId) return [];

  const res = await fetch(`${process.env.NEXT_BASE_URL_V1}/orders/user/${userId}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to load your orders");

  const orders: Order[] = await res.json();

  // الأحدث الأول
  return orders.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}