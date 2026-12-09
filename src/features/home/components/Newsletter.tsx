"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight, Leaf, Mail, Smartphone, Star, Tag, Truck } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast.error("Please enter a valid email");
    toast.success("Thanks for subscribing!");
    setEmail("");
  }

  return (
    <section className="grid gap-6 rounded-3xl bg-linear-to-br from-green-50 to-orange-50/40 p-6 shadow-sm md:p-10 lg:grid-cols-5">
      {/* Newsletter */}
      <div className="lg:col-span-3">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-green-600 text-white">
            <Mail className="size-5" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-green-600">Newsletter</p>
            <p className="text-xs text-gray-500">50,000+ subscribers</p>
          </div>
        </div>

        <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
          Get the Freshest Updates <span className="text-green-600">Delivered Free</span>
        </h2>
        <p className="mt-2 text-gray-500">Weekly recipes, seasonal offers &amp; exclusive member perks.</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { icon: Leaf, label: "Fresh Picks Weekly" },
            { icon: Truck, label: "Free Delivery Codes" },
            { icon: Tag, label: "Members-Only Deals" },
          ].map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs">
              <Icon className="size-3.5 text-green-600" /> {label}
            </span>
          ))}
        </div>

        <form onSubmit={subscribe} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-12 flex-1 rounded-xl border border-gray-200 bg-white px-4 text-sm outline-none focus:border-green-600"
          />
          <button className="flex h-12 items-center justify-center gap-2 rounded-xl bg-green-600 px-6 font-semibold text-white shadow-lg shadow-green-600/30 hover:bg-green-700">
            Subscribe <ArrowRight className="size-4" />
          </button>
        </form>
        <p className="mt-2 text-xs text-gray-400">✓ Unsubscribe anytime. No spam, ever.</p>
      </div>

      {/* App */}
      <div className="relative overflow-hidden rounded-2xl bg-gray-900 p-6 text-white lg:col-span-2">
        <span className="absolute -right-12 -top-12 size-40 rounded-full bg-green-500/20 blur-2xl" />
        <span className="relative inline-flex items-center gap-1 rounded-full bg-green-500/20 px-3 py-1 text-xs text-green-400">
          <Smartphone className="size-3.5" /> MOBILE APP
        </span>
        <h3 className="relative mt-4 text-xl font-bold">Shop Faster on Our App</h3>
        <p className="relative mt-2 text-sm text-gray-400">Get app-exclusive deals &amp; 15% off your first order.</p>

        <div className="relative mt-5 space-y-3">
          {[
            { small: "DOWNLOAD ON", big: "App Store" },
            { small: "GET IT ON", big: "Google Play" },
          ].map((s) => (
            <a key={s.big} href="#" className="flex items-center gap-3 rounded-xl border border-gray-700 bg-gray-800 px-4 py-2.5 hover:bg-gray-700">
              <Smartphone className="size-5" />
              <span>
                <span className="block text-[10px] text-gray-400">{s.small}</span>
                <span className="block text-sm font-semibold">{s.big}</span>
              </span>
            </a>
          ))}
        </div>

        <p className="relative mt-5 flex items-center gap-1 text-xs text-gray-400">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-3.5 fill-yellow-400 text-yellow-400" />
          ))}
          <span className="ml-1">4.9 · 100K+ downloads</span>
        </p>
      </div>
    </section>
  );
}