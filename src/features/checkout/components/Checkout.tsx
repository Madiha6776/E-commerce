"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  ArrowLeft,
  Banknote,
  Bookmark,
  Building2,
  Check,
  CreditCard,
  Home,
  Info,
  Loader2,
  Lock,
  MapPin,
  Phone,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Wallet,
} from "lucide-react";
import Loading from "@/components/ui/Loading";
import { useCart } from "@/features/cart/hooks/useCart";
import EmptyCart from "@/features/cart/components/EmptyCart";
import { checkoutSchema, CheckoutSchemaType } from "../schemas/checkout.schema";
import { cashOrder, onlineOrder } from "../apis/pay.action";
import { getAddresses } from "../apis/addresses.action";

const FREE_SHIPPING_LIMIT = 500;
const SHIPPING_FEE = 50;

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100";

export default function Checkout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: cart, isLoading } = useCart();
  const { data: addresses = [] } = useQuery({
    queryKey: ["addresses"],
    queryFn: getAddresses,
  });
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutSchemaType>({
    resolver: zodResolver(checkoutSchema),
    mode: "onTouched",
    defaultValues: { city: "", details: "", phone: "", paymentMethod: "cash" },
  });

  const paymentMethod = watch("paymentMethod");

  if (isLoading) return <Loading />;
  if (!cart || cart.numOfCartItems === 0) return <EmptyCart />;

  const subtotal = cart.data.totalCartPrice;
  const shipping = subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  function chooseAddress(id: string | null) {
    setSelectedAddress(id);
    const address = addresses.find((a) => a._id === id);
    const opts = { shouldValidate: !!address };
    setValue("city", address?.city ?? "", opts);
    setValue("details", address?.details ?? "", opts);
    setValue("phone", address?.phone ?? "", opts);
  }

  async function onSubmit({
    paymentMethod,
    ...shippingAddress
  }: CheckoutSchemaType) {
    if (!cart) return;

    if (paymentMethod === "cash") {
      const res = await cashOrder(cart.cartId, shippingAddress);
      if (!res.success) return toast.error(res.message);
      toast.success("Order placed successfully");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      router.push("/allorders");
    } else {
      const res = await onlineOrder(cart.cartId, shippingAddress);
      if (!res.success || !res.url) return toast.error(res.message);
      window.location.href = res.url;
    }
  }

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-4 text-sm text-gray-500">
        <Link href="/" className="hover:text-green-600">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/cart" className="hover:text-green-600">
          Cart
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">Checkout</span>
      </nav>

      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-xl bg-green-600 text-white">
            <ShoppingBag className="size-6" />
          </span>
          <div>
            <h1 className="text-3xl font-bold">Complete Your Order</h1>
            <p className="text-sm text-gray-500">
              Review your items and complete your purchase
            </p>
          </div>
        </div>
        <Link
          href="/cart"
          className="hidden items-center gap-1.5 text-sm text-green-600 hover:underline sm:flex"
        >
          <ArrowLeft className="size-4" /> Back to Cart
        </Link>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="grid gap-6 lg:grid-cols-3"
      >
        <div className="space-y-6 lg:col-span-2">
          {/* ===== Shipping Address ===== */}
          <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <SectionHeader
              icon={Home}
              title="Shipping Address"
              sub="Where should we deliver your order?"
            />

            <div className="space-y-5 p-6">
              {/* Saved */}
              {addresses.length > 0 && (
                <div>
                  <p className="flex items-center gap-2 font-medium">
                    <Bookmark className="size-4 fill-green-600 text-green-600" />{" "}
                    Saved Addresses
                  </p>
                  <p className="mb-3 text-sm text-gray-500">
                    Select a saved address or enter a new one below
                  </p>

                  <div className="space-y-3">
                    {addresses.map((a) => (
                      <button
                        type="button"
                        key={a._id}
                        onClick={() => chooseAddress(a._id)}
                        className={`flex w-full items-start gap-3 rounded-xl border-2 p-4 text-left transition ${
                          selectedAddress === a._id
                            ? "border-green-600 bg-green-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <span className="grid size-9 place-items-center rounded-lg bg-gray-100 text-gray-500">
                          <MapPin className="size-4" />
                        </span>
                        <div className="flex-1">
                          <p className="font-medium">{a.name}</p>
                          <p className="text-sm text-gray-500">{a.details}</p>
                          <p className="mt-1 flex gap-3 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Phone className="size-3" /> {a.phone}
                            </span>
                            <span className="flex items-center gap-1">
                              <Building2 className="size-3" /> {a.city}
                            </span>
                          </p>
                        </div>
                        {selectedAddress === a._id && (
                          <span className="grid size-6 place-items-center rounded-full bg-green-600 text-white">
                            <Check className="size-4" />
                          </span>
                        )}
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={() => chooseAddress(null)}
                      className={`flex w-full items-center gap-3 rounded-xl border-2 border-dashed p-4 text-left transition ${
                        selectedAddress === null
                          ? "border-green-500 bg-green-50"
                          : "border-gray-300 hover:border-green-400"
                      }`}
                    >
                      <span className="grid size-9 place-items-center rounded-lg bg-green-600 text-white">
                        <Plus className="size-4" />
                      </span>
                      <div>
                        <p className="font-medium text-green-700">
                          Use a different address
                        </p>
                        <p className="text-xs text-gray-500">
                          Enter a new shipping address manually
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* Info */}
              <div className="flex items-center gap-3 rounded-xl bg-green-50 p-4">
                <span className="grid size-7 place-items-center rounded-full bg-blue-100 text-blue-600">
                  <Info className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-medium text-blue-700">
                    Delivery Information
                  </p>
                  <p className="text-xs text-blue-600">
                    Please ensure your address is accurate for smooth delivery
                  </p>
                </div>
              </div>

              {/* City */}
              <Field label="City" error={errors.city?.message}>
                <IconInput icon={Building2}>
                  <input
                    placeholder="e.g. Cairo, Alexandria, Giza"
                    className={inputClass}
                    {...register("city")}
                  />
                </IconInput>
              </Field>

              {/* Street */}
              <Field label="Street Address" error={errors.details?.message}>
                <IconInput icon={MapPin} top>
                  <textarea
                    rows={3}
                    placeholder="Street name, building number, floor, apartment..."
                    className={`${inputClass} resize-none`}
                    {...register("details")}
                  />
                </IconInput>
              </Field>

              {/* Phone */}
              <Field label="Phone Number" error={errors.phone?.message}>
                <IconInput icon={Phone}>
                  <input
                    type="tel"
                    placeholder="01xxxxxxxxx"
                    className={`${inputClass} pr-36`}
                    {...register("phone")}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                    Egyptian numbers only
                  </span>
                </IconInput>
              </Field>
            </div>
          </section>

          {/* ===== Payment ===== */}
          <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <SectionHeader
              icon={Wallet}
              title="Payment Method"
              sub="Choose how you'd like to pay"
            />

            <div className="space-y-3 p-6">
              {[
                {
                  value: "cash",
                  title: "Cash on Delivery",
                  sub: "Pay when your order arrives at your doorstep",
                  icon: Banknote,
                },
                {
                  value: "online",
                  title: "Pay Online",
                  sub: "Secure payment with Credit/Debit Card via Stripe",
                  icon: CreditCard,
                },
              ].map(({ value, title, sub, icon: Icon }) => {
                const active = paymentMethod === value;
                return (
                  <label
                    key={value}
                    className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition ${
                      active
                        ? "border-green-600 bg-green-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      value={value}
                      className="sr-only"
                      {...register("paymentMethod")}
                    />
                    <span
                      className={`grid size-11 place-items-center rounded-xl ${active ? "bg-green-600 text-white shadow" : "bg-gray-100 text-gray-500"}`}
                    >
                      <Icon className="size-5" />
                    </span>
                    <div className="flex-1">
                      <p
                        className={`font-semibold ${active ? "text-green-700" : ""}`}
                      >
                        {title}
                      </p>
                      <p className="text-sm text-gray-500">{sub}</p>
                    </div>
                    <span
                      className={`grid size-6 place-items-center rounded-full border-2 ${active ? "border-green-600 bg-green-600 text-white" : "border-gray-300"}`}
                    >
                      {active && <Check className="size-4" />}
                    </span>
                  </label>
                );
              })}

              <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
                <span className="grid size-8 place-items-center rounded-full bg-green-100 text-green-600">
                  <ShieldCheck className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-medium text-green-700">
                    Secure &amp; Encrypted
                  </p>
                  <p className="text-xs text-green-600">
                    Your payment info is protected with 256-bit SSL encryption
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ===== Order Summary ===== */}
        <aside className="h-fit overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:sticky lg:top-32">
          <SectionHeader
            icon={ShoppingBag}
            title="Order Summary"
            sub={`${cart.numOfCartItems} items`}
          />

          <div className="p-5">
            <ul className="max-h-60 space-y-3 overflow-y-auto pr-1">
              {cart.data.products.map(({ _id, count, price, product }) => (
                <li
                  key={_id}
                  className="flex items-center gap-3 rounded-xl bg-gray-50 p-3"
                >
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-white">
                    <Image
                      src={product.imageCover}
                      alt={product.title}
                      fill
                      sizes="48px"
                      className="object-contain"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="line-clamp-1 text-sm font-medium">
                      {product.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      {count} × {price} EGP
                    </p>
                  </div>
                  <span className="text-sm font-bold">{count * price}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>{subtotal.toLocaleString()} EGP</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-1.5 text-gray-600">
                  <Truck className="size-4" /> Shipping
                </span>
                <span
                  className={shipping === 0 ? "font-medium text-green-600" : ""}
                >
                  {shipping === 0 ? "FREE" : `${shipping} EGP`}
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-baseline justify-between border-t border-gray-100 pt-4">
              <span className="font-semibold">Total</span>
              <span className="text-2xl font-bold text-green-600">
                {total.toLocaleString()}{" "}
                <span className="text-xs font-normal text-gray-400">EGP</span>
              </span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-green-600 to-green-700 py-3.5 font-semibold text-white shadow-lg shadow-green-600/30 hover:from-green-700 hover:to-green-800 disabled:opacity-60"
            >
              {isSubmitting ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Lock className="size-4" />
              )}
              {paymentMethod === "cash" ? "Place Order" : "Proceed to Payment"}
            </button>

            <div className="mt-4 flex justify-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <ShieldCheck className="size-3.5 text-green-600" /> Secure
              </span>
              <span className="flex items-center gap-1">
                <Truck className="size-3.5 text-blue-600" /> Fast Delivery
              </span>
              <span className="flex items-center gap-1">
                <RotateCcw className="size-3.5 text-orange-500" /> Easy Returns
              </span>
            </div>
          </div>
        </aside>
      </form>
    </main>
  );
}

/* ---------- Components صغيرة ---------- */

function SectionHeader({
  icon: Icon,
  title,
  sub,
}: {
  icon: React.ElementType;
  title: string;
  sub: string;
}) {
  return (
    <div className="bg-linear-to-r from-green-600 to-green-700 px-6 py-4 text-white">
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <Icon className="size-5" /> {title}
      </h2>
      <p className="text-sm text-green-50">{sub}</p>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium">
        {label} <span className="text-red-500">*</span>
      </label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

function IconInput({
  icon: Icon,
  top,
  children,
}: {
  icon: React.ElementType;
  top?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <span
        className={`absolute left-3 grid size-7 place-items-center rounded-md bg-gray-100 text-gray-500 ${top ? "top-3" : "top-1/2 -translate-y-1/2"}`}
      >
        <Icon className="size-4" />
      </span>
      {children}
    </div>
  );
}