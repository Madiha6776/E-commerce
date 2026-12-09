import Link from "next/link";
import { CreditCard, Mail, MapPin, Phone, ShoppingCart } from "lucide-react";
import { features } from "@/features/home/components/FeaturesBar";
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "Categories", href: "/categories" },
      { label: "Brands", href: "/brands" },
      { label: "Electronics", href: "/categories" },
      { label: "Men's Fashion", href: "/categories" },
      { label: "Women's Fashion", href: "/categories" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "My Account", href: "/profile" },
      { label: "Order History", href: "/allorders" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Shopping Cart", href: "/cart" },
      { label: "Sign In", href: "/login" },
      { label: "Create Account", href: "/register" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "#" },
      { label: "Help Center", href: "#" },
      { label: "Shipping Info", href: "#" },
      { label: "Returns & Refunds", href: "#" },
      { label: "Track Order", href: "/allorders" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  },
];

const socials = [
  { label: "Facebook", icon: FaFacebookF },
  { label: "X (Twitter)", icon: FaXTwitter },
  { label: "Instagram", icon: FaInstagram },
  { label: "YouTube", icon: FaYoutube },
];

export default function Footer() {
  return (
    <footer className="mt-16">
      {/* Features strip */}
      <div className="bg-green-50">
        <div className="container mx-auto grid grid-cols-2 gap-6 px-4 py-6 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, sub }) => (
            <div key={title} className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-lg bg-green-100 text-green-600">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-gray-500">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main */}
      <div className="bg-gray-900 text-gray-300">
        <div className="container mx-auto grid gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand + Contact + Social */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xl font-bold text-gray-900"
            >
              <ShoppingCart className="size-6 text-green-600" /> FreshCart
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              FreshCart is your one-stop destination for quality products. From
              fashion to electronics, we bring you the best brands at
              competitive prices with a seamless shopping experience.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="size-4 text-green-500" /> +1 (800) 123-4567
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-green-500" /> support@freshcart.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 text-green-500" /> 123 Commerce
                Street, New York, NY 10001
              </li>
            </ul>

                        <div className="mt-5 flex gap-2">
              {socials.map(({ label, icon: Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid size-9 place-items-center rounded-full bg-gray-800 text-gray-400 transition hover:bg-green-600 hover:text-white"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 font-semibold text-white">{col.title}</h3>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-gray-400 transition hover:text-green-500"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800">
          <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-4 py-5 text-sm text-gray-500 sm:flex-row">
            <p>© {new Date().getFullYear()} FreshCart. All rights reserved.</p>
            <div className="flex gap-4">
              {["Visa", "Mastercard", "PayPal"].map((m) => (
                <span key={m} className="flex items-center gap-1">
                  <CreditCard className="size-4" /> {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}