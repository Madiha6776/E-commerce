"use server";

import { getUserToken } from "@/next-auth/getUserToken";

export interface Address {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
}

export async function getAddresses(): Promise<Address[]> {
  const token = await getUserToken();
  if (!token) return [];

  try {
    const res = await fetch(`${process.env.NEXT_BASE_URL_V1}/addresses`, {
      headers: { token },
      cache: "no-store",
    });
    if (!res.ok) return [];
    const payload = await res.json();
    return payload.data ?? [];
  } catch {
    return [];
  }
}