"use client";

import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";
import TanProviders from "@/providers/TanProvider";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <SessionProvider>
        <TanProviders>{children}</TanProviders>
      </SessionProvider>
    </ThemeProvider>
  );
}