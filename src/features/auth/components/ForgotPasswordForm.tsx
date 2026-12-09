"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ArrowLeft, Check, Eye, EyeOff, KeyRound, Loader2, Lock, Mail, ShieldCheck } from "lucide-react";
import { forgotPassword, resetPassword, verifyResetCode } from "../apis/forgot.api";
import {
  CodeType, codeSchema, EmailType, emailSchema, NewPasswordType, newPasswordSchema,
} from "../schemas/forgot.schema";

type Step = 1 | 2 | 3;

const inputClass =
  "h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-10 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100";

export default function ForgotPasswordForm() {
  const [step, setStep] = useState<Step>(1);
  const [email, setEmail] = useState("");

  const titles = {
    1: { title: "Forgot Password?", sub: "No worries, we'll send you a reset code" },
    2: { title: "Check Your Email", sub: `Enter the 6-digit code sent to ${email}` },
    3: { title: "Create New Password", sub: "Your new password must be different from previous passwords" },
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-lg">
      <div className="text-center">
        <p className="text-2xl font-bold">
          <span className="text-green-600">Fresh</span>Cart
        </p>
        <h1 className="mt-3 text-2xl font-semibold">{titles[step].title}</h1>
        <p className="mt-1 text-sm text-gray-500">{titles[step].sub}</p>
      </div>

      <Stepper step={step} />

      {step === 1 && (
        <EmailStep
          onDone={(value) => {
            setEmail(value);
            setStep(2);
          }}
        />
      )}
      {step === 2 && <CodeStep email={email} onDone={() => setStep(3)} onBack={() => setStep(1)} />}
      {step === 3 && <PasswordStep email={email} />}

      {step === 1 && (
        <p className="mt-6 border-t border-gray-100 pt-6 text-center text-sm text-gray-600">
          Remember your password?{" "}
          <Link href="/login" className="font-medium text-green-600 hover:underline">
            Sign In
          </Link>
        </p>
      )}
    </div>
  );
}

/* ---------- Stepper ---------- */
function Stepper({ step }: { step: Step }) {
  const icons = [Mail, KeyRound, Lock];

  return (
    <div className="my-6 flex items-center justify-center">
      {icons.map((Icon, i) => {
        const n = i + 1;
        const done = n < step;
        const active = n === step;
        return (
          <div key={n} className="flex items-center">
            <span
              className={`grid size-9 place-items-center rounded-full transition ${
                done || active ? "bg-green-600 text-white" : "bg-gray-100 text-gray-400"
              } ${active ? "ring-4 ring-green-100" : ""}`}
            >
              {done ? <Check className="size-4" /> : <Icon className="size-4" />}
            </span>
            {n < 3 && <span className={`h-0.5 w-14 ${n < step ? "bg-green-600" : "bg-gray-200"}`} />}
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Step 1 ---------- */
function EmailStep({ onDone }: { onDone: (email: string) => void }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<EmailType>({
    resolver: zodResolver(emailSchema),
  });

  async function onSubmit({ email }: EmailType) {
    const res = await forgotPassword(email);
    if (!res.success) return toast.error(res.message);
    toast.success("Reset code sent to your email");
    onDone(email);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-sm font-medium">Email Address</label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
          <input type="email" placeholder="Enter your email address" className={inputClass} {...register("email")} />
        </div>
        {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
      </div>

      <SubmitBtn loading={isSubmitting} text="Send Reset Code" />

      <Link href="/login" className="flex items-center justify-center gap-1.5 text-sm text-green-600 hover:underline">
        <ArrowLeft className="size-4" /> Back to Sign In
      </Link>
    </form>
  );
}

/* ---------- Step 2 ---------- */
function CodeStep({ email, onDone, onBack }: { email: string; onDone: () => void; onBack: () => void }) {
  const [resending, setResending] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CodeType>({
    resolver: zodResolver(codeSchema),
  });

  async function onSubmit({ resetCode }: CodeType) {
    const res = await verifyResetCode(resetCode);
    if (!res.success) return toast.error(res.message);
    toast.success("Code verified");
    onDone();
  }

  async function resend() {
    setResending(true);
    const res = await forgotPassword(email);
    setResending(false);
    if (res.success) toast.success("A new code has been sent");
    else toast.error(res.message);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-sm font-medium">Verification Code</label>
        <input
          inputMode="numeric"
          maxLength={6}
          placeholder="••••••"
          className="h-12 w-full rounded-xl border border-gray-200 text-center text-xl tracking-[0.6em] outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
          {...register("resetCode")}
        />
        {errors.resetCode && <p className="text-xs text-red-500">{errors.resetCode.message}</p>}
      </div>

      <p className="text-center text-sm text-gray-500">
        Didn&apos;t receive the code?{" "}
        <button type="button" onClick={resend} disabled={resending} className="font-medium text-green-600 hover:underline disabled:opacity-50">
          {resending ? "Sending..." : "Resend Code"}
        </button>
      </p>

      <SubmitBtn loading={isSubmitting} text="Verify Code" />

      <button type="button" onClick={onBack} className="flex w-full items-center justify-center gap-1.5 text-sm text-gray-500 hover:text-green-600">
        <ArrowLeft className="size-4" /> Change email address
      </button>
    </form>
  );
}

/* ---------- Step 3 ---------- */
function PasswordStep({ email }: { email: string }) {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<NewPasswordType>({
    resolver: zodResolver(newPasswordSchema),
  });

  async function onSubmit({ newPassword }: NewPasswordType) {
    const res = await resetPassword(email, newPassword);
    if (!res.success) return toast.error(res.message);
    toast.success("Password reset successfully, please sign in");
    router.push("/login");
  }

  const eye = (
    <button
      type="button"
      onClick={() => setShow((v) => !v)}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
      aria-label="Toggle password visibility"
    >
      {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
    </button>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-sm font-medium">New Password</label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
          <input type={show ? "text" : "password"} placeholder="Enter new password" className={inputClass} {...register("newPassword")} />
          {eye}
        </div>
        {errors.newPassword && <p className="text-xs text-red-500">{errors.newPassword.message}</p>}
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium">Confirm Password</label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
          <input type={show ? "text" : "password"} placeholder="Confirm new password" className={inputClass} {...register("rePassword")} />
          {eye}
        </div>
        {errors.rePassword && <p className="text-xs text-red-500">{errors.rePassword.message}</p>}
      </div>

      <SubmitBtn loading={isSubmitting} text="Reset Password" />
    </form>
  );
}

/* ---------- Button ---------- */
function SubmitBtn({ loading, text }: { loading: boolean; text: string }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-green-600 font-semibold text-white shadow-md shadow-green-600/30 hover:bg-green-700 disabled:opacity-60"
    >
      {loading && <Loader2 className="size-4 animate-spin" />}
      {text}
    </button>
  );
}