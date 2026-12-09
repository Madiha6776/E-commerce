"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import {
  ChevronDown,
  Gift,
  Headset,
  Heart,
  LogOut,
  Mail,
  Menu,
  Phone,
  Search,
  ShoppingCart,
  Truck,
  User,
  UserPlus,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/features/cart/hooks/useCart";
import { useWishlist } from "@/features/wishlist/hooks/useWishlist";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [keyword, setKeyword] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  const { data: session } = useSession();
  const userName = session?.user?.name;
  const isLoggedIn = !!session;
  const { data: cart } = useCart();
  const cartCount = cart?.numOfCartItems ?? 0;
  const { data: wishlist = [] } = useWishlist();
  const wishlistCount = wishlist.length;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = keyword.trim();
    router.push(q ? `/shop?keyword=${encodeURIComponent(q)}` : "/shop");
    setIsMenuOpen(false);
  }

  async function handleSignOut() {
    setIsMenuOpen(false);
    await signOut({ callbackUrl: "/login" });
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur dark:bg-gray-900/95">
      {" "}
      {/* Top Bar */}
      <div className="hidden border-b border-gray-200 text-xs text-gray-500 lg:block">
        <div className="container mx-auto flex h-9 items-center justify-between px-4">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <Truck className="size-3.5 text-green-600" /> Free Shipping on
              Orders 500 EGP
            </span>
            <span className="flex items-center gap-1.5">
              <Gift className="size-3.5 text-green-600" /> New Arrivals Daily
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="tel:+18001234567"
              className="flex items-center gap-1.5 hover:text-green-600"
            >
              <Phone className="size-3.5" /> +1 (800) 123-4567
            </a>
            <a
              href="mailto:support@freshcart.com"
              className="flex items-center gap-1.5 hover:text-green-600"
            >
              <Mail className="size-3.5" /> support@freshcart.com
            </a>

            {isLoggedIn ? (
              <>
                <Link
                  href="/profile"
                  className="flex items-center gap-1.5 hover:text-green-600"
                >
                  <User className="size-3.5" /> {userName}
                </Link>
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-1.5 hover:text-red-600"
                >
                  <LogOut className="size-3.5" /> Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="flex items-center gap-1.5 hover:text-green-600"
                >
                  <User className="size-3.5" /> Sign In
                </Link>
                <Link
                  href="/register"
                  className="flex items-center gap-1.5 hover:text-green-600"
                >
                  <UserPlus className="size-3.5" /> Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
      {/* Main Bar */}
      <nav className="container mx-auto flex h-16 items-center gap-4 px-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-xl font-bold"
        >
          <ShoppingCart className="size-6 text-green-600" />
          FreshCart
        </Link>

        <form
          onSubmit={handleSearch}
          className="relative mx-4 hidden flex-1 md:block"
        >
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search for products, brands and more..."
            className="h-10 w-full rounded-full border border-gray-200 bg-gray-50 pl-4 pr-12 text-sm outline-none focus:border-green-600"
          />
          <button
            type="submit"
            aria-label="Search"
            className="absolute right-1 top-1 grid size-8 place-items-center rounded-full bg-green-600 text-white hover:bg-green-700"
          >
            <Search className="size-4" />
          </button>
        </form>

        <ul className="hidden items-center gap-5 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "flex items-center gap-1 text-sm font-medium transition hover:text-green-600",
                  isActive(link.href) && "text-green-600",
                )}
              >
                {link.label}
                {link.label === "Categories" && (
                  <ChevronDown className="size-3.5" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 xl:flex">
          <span className="grid size-9 place-items-center rounded-full bg-green-50 text-green-600">
            <Headset className="size-4" />
          </span>
          <div className="leading-tight">
            <p className="text-[11px] text-gray-500">Support</p>
            <p className="text-xs font-semibold">24/7 Help</p>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <ThemeToggle />
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative rounded-full p-2 hover:bg-gray-100 hover:text-green-600"
          >
            <Heart className="size-5" />
            {wishlistCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-red-500 px-1 text-[11px] font-bold leading-5 text-white">
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link
            href="/cart"
            aria-label="Cart"
            className="relative rounded-full p-2 hover:bg-gray-100 hover:text-green-600"
          >
            <ShoppingCart className="size-5" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-green-600 px-1 text-[11px] font-bold leading-5 text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {isLoggedIn ? (
            <Link
              href="/profile"
              aria-label="Profile"
              className="hidden rounded-full p-2 hover:bg-gray-100 hover:text-green-600 lg:block"
            >
              <User className="size-5" />
            </Link>
          ) : (
            <Link
              href="/login"
              className="ml-2 hidden items-center gap-1.5 rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 lg:flex"
            >
              <User className="size-4" /> Sign In
            </Link>
          )}

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            className="rounded-full p-2 hover:bg-gray-100 lg:hidden"
          >
            {isMenuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </nav>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-gray-200 lg:hidden">
          <div className="container mx-auto space-y-2 px-4 py-4">
            <form onSubmit={handleSearch} className="md:hidden">
              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search products..."
                className="h-10 w-full rounded-full border border-gray-200 px-4 text-sm outline-none focus:border-green-600"
              />
            </form>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "block rounded-md px-3 py-2 text-sm font-medium",
                  isActive(link.href) && "bg-green-50 text-green-600",
                )}
              >
                {link.label}
              </Link>
            ))}

            {isLoggedIn ? (
              <>
                <Link
                  href="/profile"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium"
                >
                  <User className="size-4" /> {userName}
                </Link>
                <button
                  onClick={handleSignOut}
                  className="flex w-full items-center justify-center gap-2 rounded-md border border-red-200 px-3 py-2 text-sm font-medium text-red-600"
                >
                  <LogOut className="size-4" /> Sign Out
                </button>
              </>
            ) : (
              <div className="flex gap-2">
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex-1 rounded-md bg-green-600 px-3 py-2 text-center text-sm font-medium text-white"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex-1 rounded-md border border-green-600 px-3 py-2 text-center text-sm font-medium text-green-600"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
