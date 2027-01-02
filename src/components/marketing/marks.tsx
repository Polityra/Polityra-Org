import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type MarkProps = { className?: string };

function Mark({ className, children }: MarkProps & { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-7 w-9 shrink-0 text-ink", className)}
    >
      {children}
    </svg>
  );
}

export function AtlasMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <circle cx="24" cy="24" r="22" />
      <ellipse cx="24" cy="24" rx="10" ry="22" />
      <path d="M2 24h44M5.5 12.5h37M5.5 35.5h37" />
      <circle cx="39" cy="15" r="4" className="fill-cobalt stroke-none" />
    </Mark>
  );
}

export function StudioMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <rect x="2" y="3" width="56" height="42" rx="3" />
      <path d="M2 12h56M9 21h18M9 27h13M9 36h8" />
      <rect x="34" y="19" width="17" height="19" className="fill-cobalt/15 stroke-cobalt" />
      <path d="M51 38l9 4-4 1-1 4z" className="fill-ink" />
    </Mark>
  );
}

export function OpenMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <path d="M6 34h52M14 34c8 0 8-20 18-20h6c10 0 10 20 18 20" />
      <circle cx="6" cy="34" r="4" className="fill-canvas" />
      <circle cx="35" cy="14" r="4" className="fill-cobalt stroke-cobalt" />
      <circle cx="58" cy="34" r="4" className="fill-canvas" />
    </Mark>
  );
}

export function BuildMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <path d="M2 45h50M6 45V31h18v14M24 45V31h18v14" />
      <rect x="16" y="9" width="18" height="14" className="fill-cobalt/15 stroke-cobalt" />
    </Mark>
  );
}

export function PeopleMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <circle cx="14" cy="16" r="7" />
      <circle cx="44" cy="16" r="7" />
      <path d="M2 42c0-16 24-16 24 0M32 42c0-16 24-16 24 0" />
      <circle cx="29" cy="7" r="3" className="fill-cobalt stroke-none" />
    </Mark>
  );
}

export function ShareMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <circle cx="10" cy="24" r="8" className="fill-cobalt/15 stroke-cobalt" />
      <circle cx="50" cy="8" r="6" />
      <circle cx="50" cy="40" r="6" />
      <path d="M18 21l26-11M18 27l26 11" />
    </Mark>
  );
}

export function HorizonMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <path d="M2 34h60M10 41h44M20 46h24" />
      <path d="M16 34a16 16 0 0 1 32 0" />
      <circle cx="32" cy="8" r="3" className="fill-cobalt stroke-none" />
    </Mark>
  );
}

export function CodeMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <path d="M18 10L4 24l14 14M46 10l14 14-14 14" />
      <path d="M37 6L27 42" className="stroke-cobalt" />
    </Mark>
  );
}

export function ResearchMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <circle cx="26" cy="20" r="17" />
      <path d="M38 32l18 14M16 26l8-9 6 5 7-10" />
      <circle cx="37" cy="12" r="2.5" className="fill-cobalt stroke-none" />
    </Mark>
  );
}

export function DesignMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <path d="M8 40C8 8 56 40 56 8" />
      <path d="M8 8h18M38 40h18" className="stroke-cobalt" />
      <rect x="5" y="37" width="6" height="6" />
      <rect x="53" y="5" width="6" height="6" />
    </Mark>
  );
}

export function DocsMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <path d="M32 9C24 3 12 3 4 7v36c8-4 20-4 28 2 8-6 20-6 28-2V7c-8-4-20-4-28 2zM32 9v36" />
      <path d="M10 16h15M10 23h15M39 16h15" />
      <path d="M39 23h10" className="stroke-cobalt" />
    </Mark>
  );
}

export function SecurityMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <rect x="14" y="21" width="36" height="24" rx="3" />
      <path d="M21 21v-7a11 11 0 0 1 22 0v7" />
      <circle cx="32" cy="31" r="3.5" className="fill-cobalt stroke-none" />
      <path d="M32 34v5" />
    </Mark>
  );
}

export function SupportMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <path d="M3 5h36v23H18L9 36v-8H3z" />
      <path d="M44 16h17v23h-6v7l-8-7H27v-6" className="stroke-cobalt" />
    </Mark>
  );
}

export function AccessMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <circle cx="32" cy="24" r="22" />
      <circle cx="32" cy="12" r="3.5" className="fill-cobalt stroke-none" />
      <path d="M18 19l14 3 14-3M32 22v9l-7 10M32 31l7 10" />
    </Mark>
  );
}

export function ViewMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <path d="M2 24C18 2 46 2 62 24 46 46 18 46 2 24z" />
      <circle cx="32" cy="24" r="9" />
      <circle cx="32" cy="24" r="3.5" className="fill-cobalt stroke-none" />
    </Mark>
  );
}

export function BalanceMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <path d="M32 6v39M20 45h24M8 11h48" />
      <path d="M2 28l8-17 8 17a8 6 0 0 1-16 0zM46 28l8-17 8 17a8 6 0 0 1-16 0z" />
      <circle cx="32" cy="6" r="3" className="fill-cobalt stroke-none" />
    </Mark>
  );
}

export function IdeaMark({ className }: MarkProps) {
  return (
    <Mark className={className}>
      <path d="M26 37c0-7-9-9-9-19a15 15 0 0 1 30 0c0 10-9 12-9 19zM26 42h12M29 46h6" />
      <path d="M26 20l6 6 6-6" className="stroke-cobalt" />
      <path d="M4 18h6M54 18h6" />
    </Mark>
  );
}