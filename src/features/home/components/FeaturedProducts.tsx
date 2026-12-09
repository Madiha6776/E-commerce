import ProductItem from "@/features/Products/ProductItem";
import { getFeaturedProducts } from "../apis/home.api";
import { SectionTitle } from "./CategorySection";

export default async function FeaturedProducts() {
  const products = await getFeaturedProducts();

  return (
    <section>
      <SectionTitle first="Featured" second="Products" href="/shop" />
      <div className="-mx-2 flex flex-wrap">
        {products.map((prod) => (
          <ProductItem key={prod._id} prod={prod} />
        ))}
      </div>
    </section>
  );
}