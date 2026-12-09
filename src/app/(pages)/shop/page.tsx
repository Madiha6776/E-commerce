import { Suspense } from "react";
import Products from "@/features/Products/components/Products";
import Loading from "@/components/ui/Loading";
import type { ProductsQuery } from "@/features/Products/services/products.service";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<ProductsQuery>;
}) {
  const query = await searchParams;

  return (
    <Suspense key={JSON.stringify(query)} fallback={<Loading />}>
      <Products query={query} />
    </Suspense>
  );
}