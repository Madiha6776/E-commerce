import type { ProductsResponse } from "../interfaces/product.interface";

export interface ProductsQuery {
  page?: string;
  keyword?: string;
}

export async function getProducts(
  query: ProductsQuery = {},
): Promise<ProductsResponse> {
  try {
    // ===== البحث =====
    
    if (query.keyword) {
      const response = await fetch(
        `${process.env.PUBLIC_API}/products?limit=100`,
        {
          cache: "no-store",
        },
      );
      if (!response.ok)
        throw new Error("failed to fetch " + response.statusText);

      const payload: ProductsResponse = await response.json();
      const q = query.keyword.trim().toLowerCase();

      const filtered = payload.data.filter(
        (product) =>
          product.title.toLowerCase().includes(q) ||
          product.category?.name.toLowerCase().includes(q) ||
          product.brand?.name.toLowerCase().includes(q),
      );

      return {
        ...payload,
        results: filtered.length,
        metadata: {
          ...payload.metadata,
          currentPage: 1,
          numberOfPages: 1,
          limit: filtered.length,
        },
        data: filtered,
      };
    }

    // ===== pagination =====
    const params = new URLSearchParams({ limit: "40" });
    if (query.page) params.set("page", query.page);

    const response = await fetch(
      `${process.env.PUBLIC_API}/products?${params}`,
      {
        cache: "no-store",
      },
    );
    if (!response.ok) throw new Error("failed to fetch " + response.statusText);

    return response.json();
  } catch (error) {
    throw error;
  }
}
