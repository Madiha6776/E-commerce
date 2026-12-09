import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const token = await getToken({ req });
  if (!token) return NextResponse.json({ message: "unauthorized" }, { status: 401 });

  const data = await fetch(`${process.env.NEXT_BASE_URL_V1}/wishlist`, {
    headers: { token: token.token },
    cache: "no-store",
  });
  const payload = await data.json();

  return NextResponse.json({ payload }, { status: data.status });
}