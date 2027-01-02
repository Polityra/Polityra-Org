
import { Suspense } from "react";
import { Logo } from "@/components/brand/logo";
import { NavbarClient } from "./navbar-client";

 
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
      <NavbarClient authenticated={false} />
    </Suspense>
  );
}
