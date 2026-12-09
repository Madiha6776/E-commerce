import Image from "next/image";
import { Lock, Mail, ShieldCheck } from "lucide-react";
import ForgotPasswordForm from "@/features/auth/components/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <div className="container mx-auto grid items-center gap-12 px-4 py-14 lg:grid-cols-2">
      {/* Left */}
      <div className="hidden text-center lg:block">
        <div className="relative mx-auto aspect-3/2 max-w-md overflow-hidden rounded-2xl shadow-lg">
          <Image src="/images/reset-password.png" alt="Reset password" fill sizes="448px" className="object-cover" priority />
        </div>
        <h2 className="mt-8 text-3xl font-bold">Reset Your Password</h2>
        <p className="mx-auto mt-3 max-w-md text-gray-600">
          Don&apos;t worry, it happens to the best of us. We&apos;ll help you get back into your account in no time.
        </p>
        <div className="mt-5 flex justify-center gap-6 text-sm text-gray-500">
          <span className="flex items-center gap-1.5"><Mail className="size-4 text-green-600" /> Email Verification</span>
          <span className="flex items-center gap-1.5"><ShieldCheck className="size-4 text-green-600" /> Secure Reset</span>
          <span className="flex items-center gap-1.5"><Lock className="size-4 text-green-600" /> Encrypted</span>
        </div>
      </div>

      {/* Right */}
      <div className="mx-auto w-full max-w-md">
        <ForgotPasswordForm />
      </div>
    </div>
  );
}