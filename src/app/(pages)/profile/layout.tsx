import Link from "next/link";
import { User } from "lucide-react";
import ProfileSidebar from "@/features/profile/components/ProfileSidebar";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <section className="bg-linear-to-r from-green-600 via-green-500 to-green-400 text-white">
        <div className="container mx-auto px-4 py-12">
          <nav className="mb-4 text-sm text-green-50">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">My Account</span>
          </nav>
          <div className="flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-2xl bg-white/20 shadow-lg backdrop-blur">
              <User className="size-7" />
            </span>
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">My Account</h1>
              <p className="mt-1 text-green-50">Manage your addresses and account settings</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="container mx-auto grid gap-6 px-4 py-8 lg:grid-cols-4">
          <ProfileSidebar />
          <div className="lg:col-span-3">{children}</div>
        </div>
      </section>
    </>
  );
}