"use server";

import { getUserToken } from "@/next-auth/getUserToken";

export async function addAddress(body: { name: string; details: string; phone: string; city: string }) {
  const token = await getUserToken();
  if (!token) throw new Error("unauthorized");

  const data = await fetch(`${process.env.NEXT_BASE_URL_V1}/addresses`, {
    method: "post",
    body: JSON.stringify(body),
    headers: {
      "content-type": "application/json",
      token,
    },
  });

  if (!data.ok) throw new Error("failed to add address");

  return data.json();
}

export async function removeAddress(id: string) {
  const token = await getUserToken();
  if (!token) throw new Error("unauthorized");

  const data = await fetch(`${process.env.NEXT_BASE_URL_V1}/addresses/${id}`, {
    method: "delete",
    headers: { token },
  });

  if (!data.ok) throw new Error("failed to remove address");

  return data.json();
}

export async function updateMe(body: { name?: string; email?: string; phone?: string }) {
  const token = await getUserToken();
  if (!token) throw new Error("unauthorized");

  const data = await fetch(`${process.env.NEXT_BASE_URL_V1}/users/updateMe/`, {
    method: "put",
    body: JSON.stringify(body),
    headers: {
      "content-type": "application/json",
      token,
    },
  });

  const payload = await data.json();
  if (!data.ok) throw new Error(payload.errors?.msg || payload.message || "failed to update profile");

  return payload;
}

export async function changePassword(body: { currentPassword: string; password: string; rePassword: string }) {
  const token = await getUserToken();
  if (!token) throw new Error("unauthorized");

  const data = await fetch(`${process.env.NEXT_BASE_URL_V1}/users/changeMyPassword`, {
    method: "put",
    body: JSON.stringify(body),
    headers: {
      "content-type": "application/json",
      token,
    },
  });

  if (!data.ok) throw new Error("failed to change password, check your current password");

  return data.json();
}