import { ProductInterface } from "@/features/Products/interfaces/product.interface";

export async function getSingleProduct(id: string): Promise<{ data: ProductInterface }> {
  try {
    const response = await fetch(`${process.env.PUBLIC_API}/products/${id}`, {
      cache: "no-store",
    });
    if (!response.ok) throw new Error("failed to fetch " + response.statusText);

    return response.json();
  } catch (error) {
    throw error;
  }
}


export async function getRelatedProducts(categoryId: string) {
  try {
    const response = await fetch(
      `${process.env.PUBLIC_API}/products?category[in]=${categoryId}&limit=6`,
      { cache: "no-store" }
    );
    if (!response.ok) throw new Error("failed to fetch " + response.statusText);

    return response.json();
  } catch (error) {
    throw error;
  }
}