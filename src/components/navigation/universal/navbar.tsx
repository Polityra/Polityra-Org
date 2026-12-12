
import { Suspense } from "react";
import { ApiError, request } from "@/lib/api/proxy";
import { Logo } from "@/components/brand/logo";
import { NavbarClient } from "./navbar-client";

async function NavbarAuth() {
  let authenticated = false;

  try {
    const result = await request<{ userId: number }>("/api/auth/me");
    authenticated = Boolean(result.data?.userId);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
  }

  return <NavbarClient authenticated={authenticated} />;
}

function NavbarFallback() {
  return (
    <header className="sticky top-0 z-[9999] isolate w-full border-b border-transparent bg-canvas/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Logo />
        {/* Mirrors the real navbar so the swap-in is invisible */}
      </div>
    </header>
  );
}

export function Navbar() {
  return (
    <Suspense fallback={<NavbarFallback />}>
      <NavbarAuth />
    </Suspense>
  );
}
