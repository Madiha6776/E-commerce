"use client";

import { useState } from "react";
import { Check, FileText, Star, Truck } from "lucide-react";

interface Props {
  description: string;
  category: string;
  subcategory: string;
  brand: string;
  sold: number;
  ratingsAverage: number;
  ratingsQuantity: number;
}

export default function ProductTabs(p: Props) {
  const [tab, setTab] = useState<"details" | "reviews" | "shipping">("details");

  const tabs = [
    { id: "details", label: "Product Details", icon: FileText },
    { id: "reviews", label: `Reviews (${p.ratingsQuantity})`, icon: Star },
    { id: "shipping", label: "Shipping & Returns", icon: Truck },
  ] as const;

  return (
    <div className="mt-8 rounded-xl border border-gray-200 bg-white">
      <div className="flex overflow-x-auto border-b border-gray-200">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex shrink-0 items-center gap-2 border-b-2 px-5 py-3 text-sm font-medium transition ${
              tab === id
                ? "border-green-600 bg-green-50/50 text-green-600"
                : "border-transparent text-gray-600 hover:text-green-600"
            }`}
          >
            <Icon className="size-4" /> {label}
          </button>
        ))}
      </div>

      <div className="p-6">
        {tab === "details" && (
          <>
            <h3 className="font-semibold">About this Product</h3>
            <p className="mt-2 text-sm text-gray-600">{p.description}</p>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg bg-gray-50 p-4">
                <h4 className="mb-3 text-sm font-medium">Product Information</h4>
                <dl className="space-y-2 text-sm">
                  {[
                    ["Category", p.category],
                    ["Subcategory", p.subcategory],
                    ["Brand", p.brand],
                    ["Items Sold", `${p.sold}+ sold`],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4">
                      <dt className="text-gray-500">{label}</dt>
                      <dd className="text-right text-gray-900">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <h4 className="mb-3 text-sm font-medium">Key Features</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  {["Premium Quality Product", "100% Authentic Guarantee", "Fast & Secure Packaging", "Quality Tested"].map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="size-4 text-green-600" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        )}

        {tab === "reviews" && (
          <div className="flex items-center gap-4">
            <span className="text-4xl font-bold">{p.ratingsAverage}</span>
            <p className="text-sm text-gray-500">Based on {p.ratingsQuantity} reviews</p>
          </div>
        )}

        {tab === "shipping" && (
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• Free delivery on orders over 500 EGP.</li>
            <li>• Delivery within 3–5 business days.</li>
            <li>• 30 days return policy — money back guaranteed.</li>
          </ul>
        )}
      </div>
    </div>
  );
}