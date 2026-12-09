import { ShieldCheck, Star, Truck } from "lucide-react";
import RegisterForm from "@/features/auth/components/RegisterForm";

const features = [
  { icon: Star, title: "Premium Quality", text: "Premium quality products sourced from trusted suppliers." },
  { icon: Truck, title: "Fast Delivery", text: "Same-day delivery available in most areas" },
  { icon: ShieldCheck, title: "Secure Shopping", text: "Your data and payments are completely secure" },
];

export default function RegisterPage() {
  return (
    <div className="container mx-auto grid gap-10 px-4 py-12 lg:grid-cols-2 lg:items-start">
      {/* Left */}
      <div className="hidden lg:block">
        <h1 className="text-4xl font-bold text-gray-800">
          Welcome to <span className="text-green-600">FreshCart</span>
        </h1>
        <p className="mt-3 text-lg text-gray-600">
          Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.
        </p>

        <ul className="mt-8 space-y-6">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-green-100 text-green-600">
                <Icon className="size-5" />
              </span>
              <div>
                <h3 className="font-medium text-gray-800">{title}</h3>
                <p className="text-sm text-gray-600">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* Testimonial */}
        <div className="mt-8 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-green-100 font-semibold text-green-700">
              SJ
            </span>
            <div>
              <p className="text-sm font-medium">Sarah Johnson</p>
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
          </div>
          <p className="mt-3 text-sm italic text-gray-600">
            &quot;FreshCart has transformed my shopping experience. The quality of the products is
            outstanding, and the delivery is always on time. Highly recommend!&quot;
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="mx-auto w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-lg">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-semibold text-gray-800">Create Your Account</h2>
          <p className="mt-1 text-sm text-gray-600">Start your fresh journey with us today</p>
        </div>
        <RegisterForm />
      </div>
    </div>
  );
}