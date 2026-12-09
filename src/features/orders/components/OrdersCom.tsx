import Link from "next/link";
import { Package, ShoppingBag } from "lucide-react";
import { getUserOrders } from "../apis/orders.api";
import OrderCard from "./OrderCard";

export default async function OrdersCom() {
  const orders = await getUserOrders();

  return (
    <main className="container mx-auto px-4 py-8">
      <nav className="mb-4 text-sm text-gray-500">
        <Link href="/" className="hover:text-green-600">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">My Orders</span>
      </nav>

      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-xl bg-green-600 text-white shadow">
            <Package className="size-6" />
          </span>
          <div>
            <h1 className="text-3xl font-bold">My Orders</h1>
            <p className="text-sm text-gray-500">Track and manage your {orders.length} orders</p>
          </div>
        </div>
        <Link href="/shop" className="hidden items-center gap-1.5 text-sm text-green-600 hover:underline sm:flex">
          <ShoppingBag className="size-4" /> Continue Shopping
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="mx-auto flex max-w-lg flex-col items-center rounded-3xl border border-gray-200 bg-white px-6 py-12 text-center">
          <span className="grid size-16 place-items-center rounded-2xl bg-green-50 text-green-600">
            <Package className="size-8" />
          </span>
          <h2 className="mt-5 text-xl font-bold">No orders yet</h2>
          <p className="mt-2 text-gray-500">When you place an order, it will show up here.</p>
          <Link href="/shop" className="mt-6 rounded-xl bg-green-600 px-5 py-2.5 font-semibold text-white hover:bg-green-700">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <OrderCard key={order._id} order={order} />
          ))}
        </div>
      )}
    </main>
  );
}