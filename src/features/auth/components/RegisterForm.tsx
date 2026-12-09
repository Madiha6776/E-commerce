"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2, UserPlus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { registerSchema, RegisterSchemaType } from "../schemas/register.schema";
import { signUp } from "../apis/register.api";


// بتحسب قوة الباسورد من 0 لـ 5
function getStrength(password: string) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (!password) return { label: "", width: "0%", color: "bg-gray-200" };
  if (score <= 2) return { label: "Weak", width: "33%", color: "bg-red-500" };
  if (score <= 4) return { label: "Medium", width: "66%", color: "bg-yellow-500" };
  return { label: "Strong", width: "100%", color: "bg-green-600" };
}

export default function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterSchemaType>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      terms: false,
    },
  });

  const strength = getStrength(watch("password"));

  async function onSubmit({ terms, ...values }: RegisterSchemaType) {
    const res = await signUp(values);

    if (res.success) {
      toast.success(res.message);
      router.push("/login");
    } else {
      toast.error(res.message);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* Social */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => toast.info("Coming soon")}
          className="flex h-10 items-center justify-center gap-2 rounded-md border border-gray-200 text-sm font-medium hover:bg-gray-50"
        >
          <span className="text-base font-bold text-red-500">G</span> Google
        </button>
        <button
          type="button"
          onClick={() => toast.info("Coming soon")}
          className="flex h-10 items-center justify-center gap-2 rounded-md border border-gray-200 text-sm font-medium hover:bg-gray-50"
        >
          <span className="grid size-4 place-items-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
            f
          </span>
          Facebook
        </button>
      </div>

      {/* or */}
      <div className="flex items-center gap-3 text-sm text-gray-500">
        <span className="h-px flex-1 bg-gray-200" />
        or
        <span className="h-px flex-1 bg-gray-200" />
      </div>

      {/* Name */}
      <Field label="Name" error={errors.name?.message}>
        <Input placeholder="Ali" className="h-10" aria-invalid={!!errors.name} {...register("name")} />
      </Field>

      {/* Email */}
      <Field label="Email" error={errors.email?.message}>
        <Input
          type="email"
          placeholder="ali@example.com"
          className="h-10"
          aria-invalid={!!errors.email}
          {...register("email")}
        />
      </Field>

      {/* Password */}
      <Field label="Password" error={errors.password?.message}>
        <div className="relative">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="create a strong password"
            className="h-10 pr-10"
            aria-invalid={!!errors.password}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            aria-label="Toggle password visibility"
          >
            {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>

        {/* Strength bar */}
        <div className="mt-2 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-200">
            <div
              className={`h-full rounded-full transition-all ${strength.color}`}
              style={{ width: strength.width }}
            />
          </div>
          <span className="w-14 text-xs text-gray-500">{strength.label}</span>
        </div>
        {!errors.password && (
          <p className="text-xs text-gray-500">
            Must be at least 8 characters with uppercase, lowercase and numbers
          </p>
        )}
      </Field>

      {/* Confirm Password */}
      <Field label="Confirm Password" error={errors.rePassword?.message}>
        <Input
          type={showPassword ? "text" : "password"}
          placeholder="confirm your password"
          className="h-10"
          aria-invalid={!!errors.rePassword}
          {...register("rePassword")}
        />
      </Field>

      {/* Phone */}
      <Field label="Phone Number" error={errors.phone?.message}>
        <Input
          type="tel"
          placeholder="01xxxxxxxxx"
          className="h-10"
          aria-invalid={!!errors.phone}
          {...register("phone")}
        />
      </Field>

      {/* Terms */}
      <div>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" className="size-4 accent-green-600" {...register("terms")} />
          <span>
            I agree to the{" "}
            <Link href="#" className="text-green-600 hover:underline">Terms of Service</Link> and{" "}
            <Link href="#" className="text-green-600 hover:underline">Privacy Policy</Link>{" "}
            <span className="text-red-500">*</span>
          </span>
        </label>
        {errors.terms && <p className="mt-1 text-xs text-red-500">{errors.terms.message}</p>}
      </div>

      {/* Submit */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-10 w-full bg-green-600 hover:bg-green-700"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Creating account...
          </>
        ) : (
          <>
            <UserPlus className="size-4" /> Create My Account
          </>
        )}
      </Button>

      <p className="border-t border-gray-100 pt-6 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-green-600 hover:underline">
          Sign In
        </Link>
      </p>
    </form>
  );
}

// component صغير بيلف كل خانةـ label ـ input ـ error
function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label>
        {label}
        <span className="text-red-500">*</span>
      </Label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}