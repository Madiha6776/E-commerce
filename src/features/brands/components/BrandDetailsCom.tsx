import Image from "next/image";
import Link from "next/link";
import { getBrandProducts, getSingleBrand } from "../apis/brands.api";
import ProductItem from "@/features/Products/ProductItem";
import { ProductInterface } from "@/features/Products/interfaces/product.interface";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function BrandDetailsCom({ params }: PageProps) {
  const { id } = await params;

  const res = await getSingleBrand(id);
  const productsRes = await getBrandProducts(id);

  const { name, image } = res.data;
  const products: ProductInterface[] = productsRes.data;

  return (
    <>
      {/* Header */}
      <section className="bg-linear-to-r from-violet-600 via-purple-500 to-fuchsia-400 text-white">
        <div className="container mx-auto px-4 py-10">
          <nav className="mb-4 text-sm text-purple-100">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/brands" className="hover:text-white">Brands</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{name}</span>
          </nav>

          <div className="flex items-center gap-5">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-white shadow-lg">
              <Image src={image} alt={name} fill sizes="80px" className="object-contain p-2" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">{name}</h1>
              <p className="text-purple-100">{products.length} products</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <div className="container mx-auto px-4 py-10">
        {products.length > 0 ? (
          <div className="-mx-2 flex flex-wrap">
            {products.map((prod) => (
              <ProductItem key={prod._id} prod={prod} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-gray-500">
            <p>No products for this brand yet</p>
            <Link href="/shop" className="mt-3 inline-block text-purple-600 hover:underline">
              Browse all products
            </Link>
          </div>
        )}
      </div>
    </>
  );
}