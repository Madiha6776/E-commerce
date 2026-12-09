"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { title: "Fresh Products Delivered\nto your Door", sub: "Get 20% off your first order" },
  { title: "Top Brands at the\nBest Prices", sub: "New arrivals added every day" },
  { title: "Free Shipping on\nOrders over 500 EGP", sub: "Fast delivery to your doorstep" },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // بيقلب الشريحة كل 5 ثواني، وبيقف لما الماوس يكون عليه
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative h-75 overflow-hidden bg-green-600 bg-cover bg-center sm:h-95"
      style={{ backgroundImage: "url('/images/hero.jpg')" }}
    >
      {/* الصف اللي فيه الشرايح جنب بعض */}
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((s) => (
          // كل شريحة بعرض الشاشة كلها
          <div key={s.sub} className="h-full w-full shrink-0">
            {/* الـ container جوّه الشريحة، للكلام بس */}
            <div className="container mx-auto flex h-full items-center px-16">
              <div className="text-white">
                <h1 className="whitespace-pre-line text-3xl font-bold leading-tight drop-shadow sm:text-4xl">
                  {s.title}
                </h1>
                <p className="mt-3 text-green-50">{s.sub}</p>
                <div className="mt-6 flex gap-3">
                  <Link
                    href="/shop"
                    className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-green-700 shadow hover:bg-green-50"
                  >
                    Shop Now
                  </Link>
                  <Link
                    href="/shop"
                    className="rounded-lg border-2 border-white/80 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    View Deals
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={() => go(1)}
        aria-label="Previous"
        className="absolute left-4 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white text-green-700 shadow"
      >
        <ChevronLeft className="size-5" />
      </button>
      <button
        onClick={() => go(-1)}
        aria-label="Next"
        className="absolute right-4 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white text-green-700 shadow"
      >
        <ChevronRight className="size-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-white" : "w-2 bg-white/60"}`}
          />
        ))}
      </div>
    </section>
  );
}