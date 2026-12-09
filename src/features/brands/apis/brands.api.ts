export async function getBrands() {
  try {
    const response = await fetch(`${process.env.PUBLIC_API}/brands?limit=100`, {
      cache: "no-store",
    });
    if (!response.ok) throw new Error("failed to fetch " + response.statusText);

    return response.json();
  } catch (error) {
    throw error;
  }
}

export async function getSingleBrand(id: string) {
  try {
    const response = await fetch(`${process.env.PUBLIC_API}/brands/${id}`, {
      cache: "no-store",
    });
    if (!response.ok) throw new Error("failed to fetch " + response.statusText);

    return response.json();
  } catch (error) {
    throw error;
  }
}

export async function getBrandProducts(id: string) {
  try {
    const response = await fetch(`${process.env.PUBLIC_API}/products?brand=${id}`, {
      cache: "no-store",
    });
    if (!response.ok) throw new Error("failed to fetch " + response.statusText);

    return response.json();
  } catch (error) {
    throw error;
  }
}