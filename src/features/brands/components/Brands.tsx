import React from "react";
import Link from "next/link";
import { Tags } from "lucide-react";
import { getBrands } from "../apis/brands.api";
import BrandItem from "./BrandItem";
import { BrandInterface } from "../interfaces/brand.interface";

export default async function Brands() {
  const response = await getBrands();

  return (
    <>
      {/* Header */}
      <section className="bg-linear-to-r from-violet-600 via-purple-500 to-fuchsia-400 text-white">
        <div className="container mx-auto px-4 py-12">
          <nav className="mb-4 text-sm text-purple-100">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Brands</span>
          </nav>

          <div className="flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-2xl bg-white/20 shadow-lg backdrop-blur">
              <Tags className="size-7" />
            </span>
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">Top Brands</h1>
              <p className="mt-1 text-purple-100">Shop from your favorite brands</p>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-gray-50">
        <div className="container mx-auto px-4 py-10">
          <div className="-mx-2.5 flex flex-wrap">
            {response.data.map((brand: BrandInterface) => (
              <BrandItem key={brand._id} brand={brand} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}