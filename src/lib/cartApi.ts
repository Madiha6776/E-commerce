import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

// بياخد الـ token من الـ session ويبعت الـ request لـ Route API
export async function callCartApi(
  req: NextRequest,
  path: string,
  method: "GET" | "POST" | "PUT" | "DELETE",
  body?: object
) {
  const token = await getToken({ req });
  if (!token) return NextResponse.json({ message: "unauthorized" }, { status: 401 });

  const res = await fetch(`${process.env.NEXT_BASE_URL_V2}/cart${path}`, {
    method,
    headers: {
      token: token.token,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  const payload = await res.json();
  return NextResponse.json({ payload }, { status: res.status });
}