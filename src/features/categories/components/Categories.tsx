import React from "react";
import Link from "next/link";
import { Layers } from "lucide-react";
import { getCategories } from "../apis/categories.api";
import CategoryItem from "./CategoryItem";
import { CategoryInterface } from "../interfaces/category.interface";
export default async function Categories() {
  const response = await getCategories();

  return (
    <>
      {/* Header */}
      <section className="bg-linear-to-r from-green-600 via-green-500 to-green-400 text-white">
        <div className="container mx-auto px-4 py-12">
          <nav className="mb-4 text-sm text-green-50">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Categories</span>
          </nav>

          <div className="flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-2xl bg-white/20 shadow-lg backdrop-blur">
              <Layers className="size-7" />
            </span>
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">All Categories</h1>
              <p className="mt-1 text-green-50">Browse our wide range of product categories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-gray-50">
        <div className="container mx-auto px-4 py-10">
          <div className="-mx-2.5 flex flex-wrap">
            {response.data.map((cat: CategoryInterface) => (
              <CategoryItem key={cat._id} cat={cat} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}