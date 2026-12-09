async function request(url: string, init?: RequestInit) {
  const res = await fetch(url, {
    ...init,
    headers: { "Content-Type": "application/json" },
  });
  const data = await res.json();

  if (!res.ok) throw new Error(data.payload?.message ?? data.message ?? "Something went wrong");

  return data.payload;
}

export const addToCart = (productId: string) =>
  request("/api/cart", { method: "POST", body: JSON.stringify({ productId }) });

export const updateCartQuantity = (productId: string, count: number) =>
  request(`/api/cart/${productId}`, { method: "PUT", body: JSON.stringify({ count }) });

export const removeFromCart = (productId: string) =>
  request(`/api/cart/${productId}`, { method: "DELETE" });

export const clearCart = () => request("/api/cart", { method: "DELETE" });