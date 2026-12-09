"use client";

import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2, Lock, Save, User } from "lucide-react";
import { changePassword, updateMe } from "../apis/profile.api";
import { passwordSchema, PasswordType, profileSchema, ProfileType } from "../schemas/profile.schema";

const inputClass =
  "h-11 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100";

export default function SettingsCom({ userId }: { userId: string | null }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Account Settings</h2>
        <p className="text-sm text-gray-500">Update your profile information and change your password</p>
      </div>
      <ProfileCard userId={userId} />
      <PasswordCard />
    </div>
  );
}

/* ---------- Profile ---------- */
function ProfileCard({ userId }: { userId: string | null }) {
  const { data: session, update } = useSession();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProfileType>({
    resolver: zodResolver(profileSchema),
    values: { name: session?.user?.name ?? "", email: "", phone: "" },
  });

  async function onSubmit({ name, email, phone }: ProfileType) {
    try {
      await updateMe({ name, ...(email && { email }), ...(phone && { phone }) });
      await update({ name });
      toast.success("Profile updated successfully");
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 p-6">
        <CardTitle icon={User} color="bg-green-50 text-green-600" title="Profile Information" sub="Update your personal details" />

        <Field label="Full Name" error={errors.name?.message}>
          <input className={inputClass} {...register("name")} />
        </Field>
        <Field label="Email Address" error={errors.email?.message}>
          <input type="email" placeholder="Enter your email" className={inputClass} {...register("email")} />
        </Field>
        <Field label="Phone Number" error={errors.phone?.message}>
          <input type="tel" placeholder="01xxxxxxxxx" className={inputClass} {...register("phone")} />
        </Field>

        <button
          disabled={isSubmitting}
          className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-green-600/30 hover:bg-green-700 disabled:opacity-60"
        >
          {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />} Save Changes
        </button>
      </form>

      <div className="space-y-3 border-t border-gray-100 bg-gray-50 p-6 text-sm">
        <p className="font-semibold">Account Information</p>
        <div className="flex justify-between">
          <span className="text-gray-500">User ID</span>
          <span className="font-mono text-xs">{userId ?? "—"}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Role</span>
          <span className="rounded-md bg-green-100 px-2 py-0.5 text-xs text-green-700">User</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Password ---------- */
function PasswordCard() {
  const [show, setShow] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<PasswordType>({
    resolver: zodResolver(passwordSchema),
  });

  async function onSubmit(values: PasswordType) {
    try {
      await changePassword(values);
      toast.success("Password changed, please sign in again");
      await signOut({ callbackUrl: "/login" });
    } catch (error) {
      toast.error((error as Error).message);
    }
  }

  const eye = (
    <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" aria-label="Toggle password">
      {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
    </button>
  );
  const type = show ? "text" : "password";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <CardTitle icon={Lock} color="bg-amber-50 text-amber-600" title="Change Password" sub="Update your account password" />

      <Field label="Current Password" error={errors.currentPassword?.message}>
        <div className="relative">
          <input type={type} placeholder="Enter your current password" className={`${inputClass} pr-10`} {...register("currentPassword")} />
          {eye}
        </div>
      </Field>
      <Field label="New Password" error={errors.password?.message}>
        <div className="relative">
          <input type={type} placeholder="Enter your new password" className={`${inputClass} pr-10`} {...register("password")} />
          {eye}
        </div>
      </Field>
      <Field label="Confirm New Password" error={errors.rePassword?.message}>
        <div className="relative">
          <input type={type} placeholder="Confirm your new password" className={`${inputClass} pr-10`} {...register("rePassword")} />
          {eye}
        </div>
      </Field>

      <button
        disabled={isSubmitting}
        className="flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/30 hover:bg-orange-600 disabled:opacity-60"
      >
        {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <Lock className="size-4" />} Change Password
      </button>
    </form>
  );
}

/* ---------- Helpers ---------- */
function CardTitle({ icon: Icon, color, title, sub }: { icon: React.ElementType; color: string; title: string; sub: string }) {
  return (
    <div className="mb-2 flex items-center gap-3">
      <span className={`grid size-11 place-items-center rounded-xl ${color}`}>
        <Icon className="size-5" />
      </span>
      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-gray-500">{sub}</p>
      </div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium">{label}</label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}