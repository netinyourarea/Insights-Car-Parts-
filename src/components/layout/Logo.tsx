import { Link } from "@tanstack/react-router";
import { Gauge } from "lucide-react";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      to="/"
      aria-label="Insight Car Parts home"
      className="group flex shrink-0 items-center gap-2.5"
    >
      <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-gradient-to-br from-neutral-600 via-neutral-800 to-neutral-950 shadow-[0_8px_24px_-10px_rgba(255,255,255,0.35)]">
        <Gauge className="h-5 w-5 text-neutral-100" strokeWidth={1.8} />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
            INSIGHT <span className="text-brand">CAR PARTS</span>
          </span>
          <span className="mt-1 text-[9px] uppercase tracking-[0.2em] text-neutral-400">
            Tested. Matched. Delivered.
          </span>
        </span>
      )}
    </Link>
  );
}
