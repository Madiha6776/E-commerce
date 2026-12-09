"use server";

import { cookies } from "next/headers";
import { LoginSchemaType } from "../schemas/login.schema";

export async function signIn({ rememberMe, ...data }: LoginSchemaType) {
  try {
    const payload = await fetch(`${process.env.PUBLIC_API}/auth/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const res = await payload.json();

    if (!payload.ok) {
      return { success: false, message: res.message ?? "Incorrect email or password" };
    }

    //ـ token واسم اليوزر في cookiesحفظ ال
    const cookieStore = await cookies();
    const options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax" as const,
      path: "/",


      ...(rememberMe && { maxAge: 60 * 60 * 24 * 30 }),
    };

    cookieStore.set("userToken", res.token, options);
    cookieStore.set("userName", res.user.name, { ...options, httpOnly: false });

    return { success: true, message: `Welcome back, ${res.user.name}!` };
  } catch {
    return { success: false, message: "Network error, please try again" };
  }
}