import React from "react";
import Link from "next/link";
import { PackageSearch, ShoppingBag } from "lucide-react";
import { getProducts, ProductsQuery } from "../services/products.service";
import ProductItem from "../ProductItem";
import Pagination from "./Pagination";

export default async function Products({ query = {} }: { query?: ProductsQuery }) {
  const response = await getProducts(query);
  const { currentPage, numberOfPages } = response.metadata;

  return (
    <>
      {/* Header */}
      <section className="bg-linear-to-r from-green-600 via-green-500 to-green-400 text-white">
        <div className="container mx-auto px-4 py-12">
          <nav className="mb-4 text-sm text-green-50">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">All Products</span>
          </nav>
          <div className="flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-2xl bg-white/20 shadow-lg backdrop-blur">
              <ShoppingBag className="size-7" />
            </span>
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">All Products</h1>
              <p className="mt-1 text-green-50">Explore our complete product collection</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8">
        <p className="mb-4 text-sm text-gray-500">
          Showing {response.data.length} products
          {query.keyword && (
            <>
              {" "}for &quot;<b className="text-gray-900">{query.keyword}</b>&quot; ·{" "}
              <Link href="/shop" className="text-green-600 hover:underline">Clear</Link>
            </>
          )}
        </p>

        {response.data.length > 0 ? (
          <div className="-mx-2 flex flex-wrap">
            {response.data.map((prod) => (
              <ProductItem key={prod._id} prod={prod} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-gray-300 py-16 text-center">
            <PackageSearch className="size-12 text-gray-300" />
            <p className="mt-3 font-medium">No products found</p>
            <Link href="/shop" className="mt-3 text-sm text-green-600 hover:underline">
              Browse all products
            </Link>
          </div>
        )}

        <Pagination
          currentPage={currentPage}
          numberOfPages={numberOfPages}
          searchParams={query as Record<string, string | undefined>}
        />
      </section>
    </>
  );
}