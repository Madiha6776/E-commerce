import Image from "next/image";
import { Clock, ShieldCheck, Truck } from "lucide-react";
import LoginForm from "@/features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="container mx-auto grid items-center gap-12 px-4 py-12 lg:grid-cols-2">
      {/* Left */}
      <div className="hidden text-center lg:block">
        <div className="relative mx-auto aspect-16/10 max-w-lg overflow-hidden rounded-2xl bg-white shadow-lg">
          <Image
            src="/images/login-cart.png"
            alt="FreshCart"
            fill
            sizes="512px"
            className="object-contain"
            priority
          />
        </div>
        <h3 className="mt-6 text-3xl font-bold text-gray-800">
          FreshCart - Your One-Stop Shop for Fresh Products
        </h3>
        <p className="mx-auto mt-3 max-w-md text-gray-600">
          Join thousands of happy customers who trust FreshCart for their daily grocery needs
        </p>
        <div className="mt-4 flex justify-center gap-6 text-sm text-gray-500">
          <span className="flex items-center gap-1.5"><Truck className="size-4 text-green-600" /> Free Delivery</span>
          <span className="flex items-center gap-1.5"><ShieldCheck className="size-4 text-green-600" /> Secure Payment</span>
          <span className="flex items-center gap-1.5"><Clock className="size-4 text-green-600" /> 24/7 Support</span>
        </div>
      </div>

      {/* Right */}
      <div className="mx-auto w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-lg">
        <div className="mb-6 text-center">
          <p className="text-2xl font-bold">
            <span className="text-green-600">Fresh</span>Cart
          </p>
          <h1 className="mt-3 text-2xl font-semibold">Welcome Back!</h1>
          <p className="mt-1 text-sm text-gray-600">
            Sign in to continue your fresh shopping experience
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}