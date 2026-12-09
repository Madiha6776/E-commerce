"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Banknote, Calendar, ChevronDown, ChevronUp, Clock, CreditCard,
  FileText, MapPin, Package, PackageCheck, Phone, Receipt, Truck,
} from "lucide-react";
import { Order } from "../interfaces/order.interface";

function getStatus(order: Order) {
  if (order.isDelivered)
    return { label: "Delivered", icon: PackageCheck, className: "bg-green-100 text-green-700" };
  if (order.isPaid)
    return { label: "On the way", icon: Truck, className: "bg-blue-100 text-blue-700" };
  return { label: "Processing", icon: Clock, className: "bg-orange-100 text-orange-700" };
}

export default function OrderCard({ order }: { order: Order }) {
  const [open, setOpen] = useState(false);

  const status = getStatus(order);
  const StatusIcon = status.icon;
  const isCard = order.paymentMethodType === "card";
  const itemsCount = order.cartItems.reduce((sum, i) => sum + i.count, 0);
  const first = order.cartItems[0]?.product;
  const subtotal = order.cartItems.reduce((sum, i) => sum + i.count * i.price, 0);
  const date = new Date(order.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article
      className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition ${
        open ? "border-green-300" : "border-gray-100"
      }`}
    >
      {/* Header */}
      <div className="flex gap-5 p-5">
        <div className="relative shrink-0">
          <div className="relative size-24 overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
            {first && (
              <Image src={first.imageCover} alt={first.title} fill sizes="96px" className="object-contain p-2" />
            )}
          </div>
          {order.cartItems.length > 1 && (
            <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-gray-900 text-[10px] font-bold text-white">
              +{order.cartItems.length - 1}
            </span>
          )}
        </div>

        <div className="flex-1">
          <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ${status.className}`}>
            <StatusIcon className="size-3.5" /> {status.label}
          </span>

          <h3 className="mt-1.5 text-lg font-bold">
            <span className="font-normal text-gray-400"># </span>
            {order.id}
          </h3>

          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
            <span className="flex items-center gap-1"><Calendar className="size-3.5" /> {date}</span>
            <span className="flex items-center gap-1"><Package className="size-3.5" /> {itemsCount} items</span>
            {order.shippingAddress?.city && (
              <span className="flex items-center gap-1"><MapPin className="size-3.5" /> {order.shippingAddress.city}</span>
            )}
          </div>

          <p className="mt-3 text-2xl font-bold">
            {order.totalOrderPrice.toLocaleString()} <span className="text-sm font-normal text-gray-400">EGP</span>
          </p>
        </div>

        <div className="flex flex-col items-end justify-between">
          <span
            title={isCard ? "Paid by card" : "Cash on delivery"}
            className={`grid size-9 place-items-center rounded-lg ${isCard ? "bg-purple-100 text-purple-600" : "bg-gray-100 text-gray-600"}`}
          >
            {isCard ? <CreditCard className="size-4" /> : <Banknote className="size-4" />}
          </span>

          <button
            onClick={() => setOpen((v) => !v)}
            className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              open ? "bg-green-600 text-white shadow" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {open ? "Hide" : "Details"}
            {open ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
          </button>
        </div>
      </div>

      {/* Details */}
      {open && (
        <div className="space-y-5 border-t border-gray-100 bg-gray-50/60 p-5">
          <div>
            <p className="mb-3 flex items-center gap-2 text-sm font-medium">
              <span className="grid size-6 place-items-center rounded-md bg-green-100 text-green-600">
                <FileText className="size-3.5" />
              </span>
              Order Items
            </p>
            <ul className="space-y-2">
              {order.cartItems.map(({ _id, count, price, product }) => (
                <li key={_id} className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-3">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-gray-50">
                    <Image src={product.imageCover} alt={product.title} fill sizes="48px" className="object-contain p-1" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{product.title}</p>
                    <p className="text-xs text-gray-500">{count} × {price} EGP</p>
                  </div>
                  <p className="text-right font-bold">
                    {count * price}
                    <span className="block text-[10px] font-normal text-gray-400">EGP</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-gray-100 bg-white p-4">
              <p className="mb-3 flex items-center gap-2 text-sm font-medium">
                <span className="grid size-6 place-items-center rounded-md bg-blue-100 text-blue-600">
                  <MapPin className="size-3.5" />
                </span>
                Delivery Address
              </p>
              {order.shippingAddress ? (
                <>
                  <p className="font-medium">{order.shippingAddress.city}</p>
                  <p className="text-sm text-gray-500">{order.shippingAddress.details}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-500">
                    <Phone className="size-3.5" /> {order.shippingAddress.phone}
                  </p>
                </>
              ) : (
                <p className="text-sm text-gray-400">No address</p>
              )}
            </div>

            <div className="rounded-xl bg-yellow-50 p-4">
              <p className="mb-3 flex items-center gap-2 text-sm font-medium">
                <span className="grid size-6 place-items-center rounded-md bg-orange-500 text-white">
                  <Receipt className="size-3.5" />
                </span>
                Order Summary
              </p>
              <div className="space-y-1.5 text-sm">
                <Row label="Subtotal" value={`${subtotal.toLocaleString()} EGP`} />
                <Row label="Shipping" value={order.shippingPrice ? `${order.shippingPrice} EGP` : "Free"} />
                {order.taxPrice > 0 && <Row label="Tax" value={`${order.taxPrice} EGP`} />}
              </div>
              <div className="mt-3 flex justify-between border-t border-yellow-200 pt-3">
                <span className="text-sm font-medium">Total</span>
                <span className="font-bold">{order.totalOrderPrice.toLocaleString()} EGP</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-gray-600">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
