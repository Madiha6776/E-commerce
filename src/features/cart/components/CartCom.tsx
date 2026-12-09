"use client";

import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ArrowLeft, Lock, ShieldCheck, ShoppingBag, ShoppingCart, Tag, Trash2, Truck } from "lucide-react";
import Loading from "@/components/ui/Loading";
import { useCart } from "../hooks/useCart";
import { clearCart } from "../apis/cart.api";
import CartItem from "./CartItem";
import EmptyCart from "./EmptyCart";

const FREE_SHIPPING_LIMIT = 500;
const SHIPPING_FEE = 50;

export default function CartCom() {
  const { data: cart, isLoading, isError, error } = useCart();
  const queryClient = useQueryClient();

  const clear = useMutation({
    mutationFn: clearCart,
    onSuccess: (res) => {
      if (!res.success) return toast.error(res.message);
      toast.success("Cart cleared");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  if (isLoading) return <Loading />;

  if (isError)
    return <p className="py-20 text-center text-red-500">{(error as Error).message}</p>;

  if (!cart || cart.numOfCartItems === 0) return <EmptyCart />;

  const items = cart.data.products;
  const subtotal = cart.data.totalCartPrice;
  const shipping = subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-4 text-sm text-gray-500">
        <Link href="/" className="hover:text-green-600">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">Shopping Cart</span>
      </nav>

      {/* Header */}
      <div className="mb-8 flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-xl bg-green-600 text-white">
          <ShoppingCart className="size-6" />
        </span>
        <div>
          <h1 className="text-3xl font-bold">Shopping Cart</h1>
          <p className="text-sm text-gray-500">
            You have <span className="font-semibold text-green-600">{cart.numOfCartItems} items</span> in your cart
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {items.map((item) => (
              <CartItem key={item._id} item={item} />
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4 text-sm">
            <Link href="/shop" className="flex items-center gap-1.5 text-green-600 hover:underline">
              <ArrowLeft className="size-4" /> Continue Shopping
            </Link>
            <button
              onClick={() => clear.mutate()}
              disabled={clear.isPending}
              className="flex items-center gap-1.5 text-gray-500 hover:text-red-600 disabled:opacity-50"
            >
              <Trash2 className="size-4" /> {clear.isPending ? "Clearing..." : "Clear all items"}
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <aside className="h-fit overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:sticky lg:top-32">
          <div className="bg-linear-to-r from-green-600 to-green-700 px-6 py-4 text-white">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <ShoppingBag className="size-5" /> Order Summary
            </h2>
            <p className="text-sm text-green-50">{cart.numOfCartItems} items in your cart</p>
          </div>

          <div className="space-y-4 p-6">
            {shipping === 0 ? (
              <div className="flex items-center gap-3 rounded-xl bg-green-50 p-4">
                <span className="grid size-9 place-items-center rounded-full bg-green-100 text-green-600">
                  <Truck className="size-4" />
                </span>
                <div>
                  <p className="font-medium text-green-700">Free Shipping!</p>
                  <p className="text-sm text-green-600">You qualify for free delivery</p>
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-yellow-50 p-4 text-sm text-yellow-800">
                Add <span className="font-semibold">{FREE_SHIPPING_LIMIT - subtotal} EGP</span> more to get free shipping
              </div>
            )}

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>{subtotal.toLocaleString()} EGP</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className={shipping === 0 ? "font-medium text-green-600" : ""}>
                  {shipping === 0 ? "FREE" : `${shipping} EGP`}
                </span>
              </div>
            </div>

            <div className="flex items-baseline justify-between border-t border-gray-100 pt-4">
              <span className="font-semibold">Total</span>
              <span className="text-2xl font-bold">
                {total.toLocaleString()} <span className="text-sm font-normal text-gray-400">EGP</span>
              </span>
            </div>

            <button
              onClick={() => toast.info("Coming soon")}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 py-2.5 text-sm hover:border-green-600 hover:text-green-600"
            >
              <Tag className="size-4" /> Apply Promo Code
            </button>

            <Link
             href={`/checkout/${cart.cartId}`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-green-600 to-green-700 py-3.5 font-semibold text-white shadow-lg shadow-green-600/30 hover:from-green-700 hover:to-green-800"
            >
              <Lock className="size-4" /> Secure Checkout
            </Link>

            <div className="flex justify-center gap-5 text-xs text-gray-500">
              <span className="flex items-center gap-1"><ShieldCheck className="size-3.5 text-green-600" /> Secure Payment</span>
              <span className="flex items-center gap-1"><Truck className="size-3.5 text-blue-600" /> Fast Delivery</span>
            </div>

            <Link href="/shop" className="flex items-center justify-center gap-1 text-sm text-green-600 hover:underline">
              <ArrowLeft className="size-4" /> Continue Shopping
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}