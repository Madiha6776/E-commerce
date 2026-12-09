import Image from "next/image";
import Link from "next/link";
import { getCategoryProducts, getSingleCategory, getSubCategories } from "../apis/categories.api";
import { SubCategoryInterface } from "../interfaces/category.interface";
import ProductItem from "@/features/Products/ProductItem";
import { ProductInterface } from "@/features/Products/interfaces/product.interface";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function CategoryDetailsCom({ params }: PageProps) {
  const { id } = await params;

  const res = await getSingleCategory(id);
  const subRes = await getSubCategories(id);
  const productsRes = await getCategoryProducts(id);

  const { name, image } = res.data;
  const subcategories: SubCategoryInterface[] = subRes.data;
  const products: ProductInterface[] = productsRes.data;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-5 rounded-2xl bg-linear-to-r from-green-600 to-green-500 p-6 text-white">
        <Image
          src={image}
          alt={name}
          width={80}
          height={80}
          className="size-20 rounded-full border-4 border-white/30 bg-white object-cover"
        />
        <div>
          <h1 className="text-3xl font-bold">{name}</h1>
          <p className="text-green-50">{products.length} products</p>
        </div>
      </div>

      {/* Subcategories */}
      {subcategories.length > 0 && (
        <div className="my-6 flex flex-wrap gap-2">
          {subcategories.map((sub) => (
            <span key={sub._id} className="rounded-full border border-gray-200 bg-white px-4 py-1.5 text-sm">
              {sub.name}
            </span>
          ))}
        </div>
      )}

      {/* Products */}
      {products.length > 0 ? (
        <div className="-mx-2 flex flex-wrap">
          {products.map((prod) => (
            <ProductItem key={prod._id} prod={prod} />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center text-gray-500">
          <p>No products in this category yet</p>
          <Link href="/shop" className="mt-3 inline-block text-green-600 hover:underline">
            Browse all products
          </Link>
        </div>
      )}
    </div>
  );
}