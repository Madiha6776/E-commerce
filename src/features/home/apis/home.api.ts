import { Category, ProductInterface } from "@/features/Products/interfaces/product.interface";

export async function getHomeCategories(): Promise<Category[]> {
  const res = await fetch(`${process.env.PUBLIC_API}/categories`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("failed to fetch categories");
  const data = await res.json();
  return data.data;
}

export async function getFeaturedProducts(): Promise<ProductInterface[]> {
  const res = await fetch(`${process.env.PUBLIC_API}/products?limit=40`, {
    next: { revalidate: 300 },
  });
  if (!res.ok) throw new Error("failed to fetch products");
  const data = await res.json();
  return data.data;
}