"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { signIn } from "next-auth/react";
import { Eye, EyeOff, Loader2, Lock, Mail, Shield, Star, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { loginSchema, LoginSchemaType } from "../schemas/login.schema";

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: { email: "", password: "", rememberMe: false },
  });

  async function handleLogin(data: LoginSchemaType) {
    const res = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    if (res?.ok) {
      toast.success("Welcome back!");
      router.push("/");
      router.refresh();
    } else {
      toast.error(res?.error ?? "Incorrect email or password");
    }
  }

  return (
    <form onSubmit={handleSubmit(handleLogin)} className="space-y-5" noValidate>
      {/* Social */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => toast.info("Coming soon")}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-gray-200 text-sm font-medium hover:bg-gray-50"
        >
          <span className="text-base font-bold text-red-500">G</span> Continue with Google
        </button>
        <button
          type="button"
          onClick={() => toast.info("Coming soon")}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-gray-200 text-sm font-medium hover:bg-gray-50"
        >
          <span className="grid size-4 place-items-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
            f
          </span>
          Continue with Facebook
        </button>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3 text-xs uppercase text-gray-500">
        <span className="h-px flex-1 bg-gray-200" />
        or continue with email
        <span className="h-px flex-1 bg-gray-200" />
      </div>

      {/* Email */}
      <div className="space-y-1.5">
        <Label htmlFor="email">Email Address</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="h-11 pl-10"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        </div>
        {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
      </div>

      {/* Password */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="password">Password</Label>
          <Link href="/forgot-password" className="text-xs text-green-600 hover:underline">
            Forgot Password?
          </Link>
        </div>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className="h-11 px-10"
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
        {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
      </div>

      {/* Remember me */}
      <label className="flex items-center gap-2 text-sm text-gray-700">
        <input type="checkbox" className="size-4 accent-green-600" {...register("rememberMe")} />
        Keep me signed in
      </label>

      {/* Submit */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-11 w-full bg-green-600 text-base hover:bg-green-700"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Signing in...
          </>
        ) : (
          "Sign In"
        )}
      </Button>

      {/* Footer */}
      <div className="border-t border-gray-100 pt-5 text-center">
        <p className="text-sm text-gray-600">
          New to FreshCart?{" "}
          <Link href="/register" className="font-medium text-green-600 hover:underline">
            Create an account
          </Link>
        </p>
        <div className="mt-4 flex justify-center gap-5 text-xs text-gray-500">
          <span className="flex items-center gap-1"><Shield className="size-3.5" /> SSL Secured</span>
          <span className="flex items-center gap-1"><Users className="size-3.5" /> 50K+ Users</span>
          <span className="flex items-center gap-1"><Star className="size-3.5" /> 4.9 Rating</span>
        </div>
      </div>
    </form>
  );
}