"use server";

// server action
import { RegisterSchemaType } from "../schemas/register.schema";

type RegisterBody = Omit<RegisterSchemaType, "terms">;

export async function signUp(values: RegisterBody) {
  try {
    const response = await fetch(`${process.env.PUBLIC_API}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message ?? "Something went wrong",
      };
    }

    return { success: true, message: "Account created successfully" };
  } catch {
    return { success: false, message: "Network error, please try again" };
  }
}
