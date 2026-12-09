import Link from "next/link";
import { ArrowRight, Flame, Sparkles } from "lucide-react";

const banners = [
  {
    icon: Flame,
    tag: "Deal of the Day",
    title: "Fresh Organic Fruits",
    sub: "Get up to 40% off on selected organic fruits",
    off: "40% OFF",
    code: "ORGANIC40",
    cta: "Shop Now",
    className: "from-emerald-500 to-green-700",
    btn: "text-green-700",
  },
  {
    icon: Sparkles,
    tag: "New Arrivals",
    title: "Exotic Vegetables",
    sub: "Discover our latest collection of premium vegetables",
    off: "25% OFF",
    code: "FRESH25",
    cta: "Explore Now",
    className: "from-orange-500 to-rose-500",
    btn: "text-orange-600",
  },
];

export default function PromoBanners() {
  return (
    <section className="grid gap-5 md:grid-cols-2">
      {banners.map(({ icon: Icon, tag, title, sub, off, code, cta, className, btn }) => (
        <div key={title} className={`relative overflow-hidden rounded-2xl bg-linear-to-br ${className} p-7 text-white`}>
          <span className="absolute -right-10 -top-10 size-36 rounded-full bg-white/10" />

          <span className="relative inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs">
            <Icon className="size-3.5" /> {tag}
          </span>
          <h3 className="relative mt-3 text-2xl font-bold">{title}</h3>
          <p className="relative mt-1 text-sm opacity-90">{sub}</p>

          <p className="relative mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold">{off}</span>
            <span className="text-xs opacity-90">
              Use code: <b>{code}</b>
            </span>
          </p>

          <Link
            href="/shop"
            className={`relative mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-sm font-semibold ${btn} hover:shadow-lg`}
          >
            {cta} <ArrowRight className="size-4" />
          </Link>
        </div>
      ))}
    </section>
  );
}