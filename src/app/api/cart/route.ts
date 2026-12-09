import { NextRequest } from "next/server";
import { callCartApi } from "@/lib/cartApi";

// GET /api/cart 
export function GET(req: NextRequest) {
  return callCartApi(req, "", "GET");
}

// POST /api/cart  
export async function POST(req: NextRequest) {
  const { productId } = await req.json();
  return callCartApi(req, "", "POST", { productId });
}

// DELETE /api/cart  
export function DELETE(req: NextRequest) {
  return callCartApi(req, "", "DELETE");
}