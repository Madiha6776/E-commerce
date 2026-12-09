import { NextRequest } from "next/server";
import { callCartApi } from "@/lib/cartApi";

type Ctx = { params: Promise<{ productId: string }> };

// PUT /api/cart/:productId  ← غير الكمية
export async function PUT(req: NextRequest, { params }: Ctx) {
  const { productId } = await params;
  const { count } = await req.json();
  return callCartApi(req, `/${productId}`, "PUT", { count: String(count) });
}

// DELETE /api/cart/:productId 
export async function DELETE(req: NextRequest, { params }: Ctx) {
  const { productId } = await params;
  return callCartApi(req, `/${productId}`, "DELETE");
}