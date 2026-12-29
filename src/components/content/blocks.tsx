import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Info, type LucideIcon } from "lucide-react";
import { Container, SectionHeading } from "@/components/marketing/primitives";
import { cn } from "@/lib/utils/cn";

export function SmartLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function PageHero({
  title,
  accent,
  description,
  action,
}: {
  title: string;
  accent: string;
  description: string;
  action?: { label: string; href: string };
}) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-20 sm:pb-24 sm:pt-28">
      <div aria-hidden="true" className="hero-atmosphere hero-atmosphere-masked absolute inset-0 -z-10" />
      <Container>
        <h1 className="max-w-4xl text-[2.8rem] font-semibold leading-[1] tracking-[-0.055em] text-[#1b1f33] sm:text-[4.5rem] lg:text-[5.5rem]">
          {title}
          <br />
          <span className="hero-title-accent">{accent}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-body sm:text-lg sm:leading-8">
          {description}
        </p>
        {action && (
          <SmartLink
            href={action.href}
            className="mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-cobalt px-7 text-sm font-semibold text-white transition-colors hover:bg-cobalt-600"
          >
            {action.label}
            <ArrowUpRight className="size-4" />
          </SmartLink>
        )}
      </Container>
    </section>
  );
}

export type Card = {
  icon: LucideIcon;
  title: string;
  text: string;
  href?: string;
  link?: string;
};

export function CardSection({
  eyebrow,
  title,
  description,
  cards,
  surface = true,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  cards: Card[];
  surface?: boolean;
}) {
  return (
    <section className={cn("py-20 sm:py-24", surface && "border-y border-line bg-surface")}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div
          className={cn(
            "mt-12 grid gap-4 sm:grid-cols-2",
            cards.length % 3 === 0 && "lg:grid-cols-3",
          )}
        >
          {cards.map(({ icon: Icon, title, text, href, link }) => (
            <article
              key={title}
              className={cn(
                "flex flex-col rounded-3xl border border-line p-7 transition-colors hover:border-cobalt-200 sm:p-8",
                surface ? "bg-canvas" : "bg-surface",
              )}
            >
              <div className="flex size-11 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-body">{text}</p>
              {href && (
                <div className="mt-auto pt-6">
                  <SmartLink
                    href={href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-cobalt-700 hover:text-ink"
                  >
                    {link}
                    <ArrowUpRight className="size-4" />
                  </SmartLink>
                </div>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export type DocSection = {
  id: string;
  title: string;
  text?: string[];
  list?: string[];
  code?: string;
  links?: { label: string; href: string }[];
};

/** Long-form layout: sticky table of contents beside numbered sections. */
export function Article({ sections, notice }: { sections: DocSection[]; notice?: string }) {
  return (
    <section className="border-t border-line bg-surface py-16 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <nav aria-label="On this page" className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-700">
              On this page
            </p>
            <div className="mt-4 border-l border-line">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="-ml-px block border-l border-transparent py-2 pl-4 text-sm text-muted hover:border-cobalt hover:text-cobalt-700"
                >
                  {s.title}
                </a>
              ))}
            </div>
          </nav>

          <div className="min-w-0 space-y-12">
            {notice && (
              <div role="note" className="flex gap-3 rounded-2xl border border-warn/30 bg-warn-soft p-5">
                <Info className="mt-0.5 size-5 shrink-0 text-warn" />
                <p className="text-sm leading-7 text-ink">{notice}</p>
              </div>
            )}
            {sections.map((s, i) => (
              <article key={s.id} id={s.id} className="scroll-mt-28">
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {s.title}
                </h2>
                {s.text?.map((p) => (
                  <p key={p} className="mt-4 text-[15px] leading-7 text-body">{p}</p>
                ))}
                {s.list && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-7 text-body marker:text-cobalt">
                    {s.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {s.code && (
                  <pre tabIndex={0} className="mt-5 overflow-x-auto rounded-2xl bg-night p-5 font-mono text-[13px] leading-6 text-white">
                    <code>{s.code}</code>
                  </pre>
                )}
                {s.links && (
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                    {s.links.map((l) => (
                      <SmartLink
                        key={l.href}
                        href={l.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-700 hover:text-ink"
                      >
                        {l.label}
                        <ArrowUpRight className="size-4" />
                      </SmartLink>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Cta({
  title,
  text,
  href,
  label,
}: {
  title: string;
  text: string;
  href: string;
  label: string;
}) {
  return (
    <section className="hero-atmosphere-dark relative isolate overflow-hidden py-20 text-center text-white sm:py-28">
      <Container>
        <h2 className="mx-auto max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base">{text}</p>
        <SmartLink
          href={href}
          className="mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-lime px-7 text-sm font-semibold text-ink hover:bg-lime/90"
        >
          {label}
          <ArrowUpRight className="size-4" />
        </SmartLink>
      </Container>
    </section>
  );
}
