"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, MapPin, Settings } from "lucide-react";

const links = [
  { href: "/profile", label: "My Addresses", icon: MapPin },
  { href: "/profile/settings", label: "Settings", icon: Settings },
];

export default function ProfileSidebar() {
  const pathname = usePathname();

  return (
    <aside className="h-fit rounded-2xl border border-gray-100 bg-white shadow-sm">
      <p className="border-b border-gray-100 px-5 py-4 font-semibold">My Account</p>
      <nav className="space-y-1 p-2">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                active ? "bg-green-50 text-green-700" : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <span className={`grid size-8 place-items-center rounded-lg ${active ? "bg-green-600 text-white" : "bg-gray-100 text-gray-500"}`}>
                <Icon className="size-4" />
              </span>
              <span className="flex-1">{label}</span>
              <ChevronRight className="size-4 text-gray-400" />
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}