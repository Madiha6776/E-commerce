import Link from "next/link";
import {
  ChevronRight,
  Home,
  RotateCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { getRelatedProducts, getSingleProduct } from "../apis/product.api";
import { calcRate } from "@/utils/calc-rate";
import GetImgSrcCom from "./GetImgSrcCom";
import ProductActions from "./ProductActions";
import ProductTabs from "./ProductTabs";
import ProductItem from "@/features/Products/ProductItem";
import { ProductInterface } from "@/features/Products/interfaces/product.interface";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailsCom({ params }: PageProps) {
  const { id } = await params;
  const res = await getSingleProduct(id);
  const {
    imageCover,
    images,
    title,
    ratingsAverage,
    ratingsQuantity,
    description,
    price,
    priceAfterDiscount,
    quantity,
    sold,
    category,
    brand,
    subcategory,
  } = res.data as ProductInterface;

  const related = await getRelatedProducts(category._id);
  const relatedProducts = (related.data as ProductInterface[])
    .filter((p) => p._id !== id)
    .slice(0, 5);

  const finalPrice = priceAfterDiscount ?? price;
  const inStock = quantity > 0;

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500">
        <Link href="/" className="flex items-center gap-1 hover:text-green-600">
          <Home className="size-4" /> Home
        </Link>
        <ChevronRight className="size-4" />
        <Link
          href={`/categories/${category._id}`}
          className="hover:text-green-600"
        >
          {category.name}
        </Link>
        {subcategory?.[0] && (
          <>
            <ChevronRight className="size-4" />
            <span>{subcategory[0].name}</span>
          </>
        )}
        <ChevronRight className="size-4" />
        <span className="text-gray-900">{title}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Images */}
        <div className="lg:col-span-4">
          <GetImgSrcCom
            cover={imageCover}
            imgs={images.length ? images : [imageCover]}
          />
        </div>

        {/* Info */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-8">
          <div className="flex gap-2">
            <span className="rounded-full bg-green-50 px-3 py-1 text-xs text-green-700">
              {category.name}
            </span>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700">
              {brand.name}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-bold text-gray-900">{title}</h1>

          <div className="mt-2 flex items-center gap-2">
            <span className="flex">{calcRate(ratingsAverage)}</span>
            <span className="text-sm text-gray-500">
              {ratingsAverage} ({ratingsQuantity} reviews)
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-gray-900">
              {finalPrice} EGP
            </span>
            {priceAfterDiscount && (
              <span className="text-lg text-gray-400 line-through">
                {price} EGP
              </span>
            )}
          </div>

          <span
            className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm ${
              inStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
            }`}
          >
            <span
              className={`size-2 rounded-full ${inStock ? "bg-green-600" : "bg-red-500"}`}
            />
            {inStock ? "In Stock" : "Out of Stock"}
          </span>

          <p className="mt-5 border-t border-gray-100 pt-5 text-gray-600">
            {description}
          </p>

          <div className="mt-5">
            <ProductActions productId={id} price={finalPrice} quantity={quantity} />          </div>

          <div className="mt-6 grid gap-4 border-t border-gray-100 pt-5 sm:grid-cols-3">
            {[
              {
                icon: Truck,
                title: "Free Delivery",
                sub: "Orders over 500 EGP",
              },
              { icon: RotateCcw, title: "30 Days Return", sub: "Money back" },
              {
                icon: ShieldCheck,
                title: "Secure Payment",
                sub: "100% Protected",
              },
            ].map(({ icon: Icon, title, sub }) => (
              <div key={title} className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-green-50 text-green-600">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-medium">{title}</p>
                  <p className="text-xs text-gray-500">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <ProductTabs
        description={description}
        category={category.name}
        subcategory={subcategory?.[0]?.name ?? "-"}
        brand={brand.name}
        sold={sold}
        ratingsAverage={ratingsAverage}
        ratingsQuantity={ratingsQuantity}
      />

      {/* You May Also Like */}
      {relatedProducts.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 border-l-4 border-green-600 pl-3 text-2xl font-bold">
            You May Also <span className="text-green-600">Like</span>
          </h2>
          <div className="-mx-2 flex flex-wrap">
            {relatedProducts.map((prod) => (
              <ProductItem key={prod._id} prod={prod} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
