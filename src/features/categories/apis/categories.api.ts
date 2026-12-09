export async function getCategories() {
  try {
    const response = await fetch(`${process.env.PUBLIC_API}/categories`, {
      cache: "no-store",
    });
    if (!response.ok) throw new Error("failed to fetch " + response.statusText);

    return response.json();
  } catch (error) {
    throw error;
  }
}

export async function getSingleCategory(id: string) {
  try {
    const response = await fetch(`${process.env.PUBLIC_API}/categories/${id}`, {
      cache: "no-store",
    });
    if (!response.ok) throw new Error("failed to fetch " + response.statusText);

    return response.json();
  } catch (error) {
    throw error;
  }
}

export async function getSubCategories(id: string) {
  try {
    const response = await fetch(`${process.env.PUBLIC_API}/categories/${id}/subcategories`, {
      cache: "no-store",
    });
    if (!response.ok) throw new Error("failed to fetch " + response.statusText);

    return response.json();
  } catch (error) {
    throw error;
  }
}

export async function getCategoryProducts(id: string) {
  try {
    const response = await fetch(`${process.env.PUBLIC_API}/products?category[in]=${id}`, {
      cache: "no-store",
    });
    if (!response.ok) throw new Error("failed to fetch " + response.statusText);

    return response.json();
  } catch (error) {
    throw error;
  }
}