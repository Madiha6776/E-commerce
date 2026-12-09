"use server";

const API = process.env.PUBLIC_API;

async function authRequest(path: string, method: "POST" | "PUT", body: object) {
  try {
    const res = await fetch(`${API}/auth/${path}`, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const payload = await res.json();

    if (!res.ok) return { success: false, message: payload.message ?? "Something went wrong" };
    return { success: true, message: payload.message ?? "Done" };
  } catch {
    return { success: false, message: "Network error, please try again" };
  }
}

// الخطوة 1: بنبعت كود على الإيميل
export async function forgotPassword(email: string) {
  return authRequest("forgotPasswords", "POST", { email });
}

// الخطوة 2: بنتأكد من الكود
export async function verifyResetCode(resetCode: string) {
  return authRequest("verifyResetCode", "POST", { resetCode });
}

// الخطوة 3: بنغير الباسورد
export async function resetPassword(email: string, newPassword: string) {
  return authRequest("resetPassword", "PUT", { email, newPassword });
}