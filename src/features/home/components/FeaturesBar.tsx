import { Headset, RotateCcw, ShieldCheck, Truck } from "lucide-react";

export const features = [
  { icon: Truck, title: "Free Shipping", sub: "On orders over 500 EGP", color: "bg-blue-50 text-blue-600" },
  { icon: ShieldCheck, title: "Secure Payment", sub: "100% secure transactions", color: "bg-green-50 text-green-600" },
  { icon: RotateCcw, title: "Easy Returns", sub: "14-day return policy", color: "bg-orange-50 text-orange-500" },
  { icon: Headset, title: "24/7 Support", sub: "Dedicated support team", color: "bg-purple-50 text-purple-600" },
];

export default function FeaturesBar() {
  return (
    <section className="bg-gray-50 py-6">
      <div className="container mx-auto grid grid-cols-2 gap-4 px-4 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, sub, color }) => (
          <div key={title} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
            <span className={`grid size-10 shrink-0 place-items-center rounded-full ${color}`}>
              <Icon className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-xs text-gray-500">{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}