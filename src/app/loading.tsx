
import { Container } from "@/components/marketing/primitives";

function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-ink/[0.07] ${className}`}
    />
  );
}

export default function Loading() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative isolate overflow-hidden pb-12 pt-24 sm:pb-16 sm:pt-32">
        <div
          aria-hidden="true"
          className="hero-atmosphere absolute inset-0 -z-10"
        />

        <Container>
          <div className="mx-auto max-w-4xl">
            <Skeleton className="h-4 w-28 rounded-md" />

            <Skeleton className="mt-8 h-14 w-full max-w-3xl sm:h-24" />
            <Skeleton className="mt-3 h-14 w-4/5 max-w-2xl sm:h-24" />

            <Skeleton className="mt-8 h-5 w-full max-w-xl" />
            <Skeleton className="mt-3 h-5 w-4/5 max-w-lg" />

            <div className="mt-9 flex flex-wrap gap-3">
              <Skeleton className="h-12 w-40 rounded-full" />
              <Skeleton className="h-12 w-36 rounded-full" />
            </div>
          </div>
        </Container>
      </section>

      {/* Main content */}
      <section className="border-y border-line bg-surface py-12 sm:py-16">
        <Container>
          <div className="flex flex-col gap-5">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-10 w-full max-w-lg sm:h-12" />
            <Skeleton className="h-4 w-full max-w-xl" />
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="rounded-2xl border border-line bg-canvas p-6"
              >
                <Skeleton className="h-11 w-11 rounded-xl" />
                <Skeleton className="mt-6 h-5 w-3/4" />
                <Skeleton className="mt-4 h-4 w-full" />
                <Skeleton className="mt-2 h-4 w-5/6" />
                <Skeleton className="mt-6 h-4 w-28" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Secondary content */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {Array.from({ length: 2 }).map((_, index) => (
              <div
                key={index}
                className="rounded-2xl border border-line bg-surface p-7 sm:p-9"
              >
                <Skeleton className="h-12 w-12 rounded-xl" />
                <Skeleton className="mt-6 h-7 w-3/4" />
                <Skeleton className="mt-4 h-4 w-full" />
                <Skeleton className="mt-2 h-4 w-5/6" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Loading indicator */}
      <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
        <div className="flex items-center gap-3 rounded-full border border-line bg-surface/95 px-5 py-3 shadow-xl backdrop-blur-xl">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt opacity-40" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cobalt" />
          </span>

          <span className="text-xs font-medium text-muted">
            Loading Polityra...
          </span>
        </div>
      </div>
    </main>
  );
}
