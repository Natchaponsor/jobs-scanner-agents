"use client";

import { NavBar } from "./NavBar";
import { Footer } from "./Footer";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-cabinet">
      <NavBar />
      <main className="mx-auto w-full max-w-[1460px] flex-1 px-4 py-5 pb-24 sm:px-6">{children}</main>
      <Footer />
    </div>
  );
}
