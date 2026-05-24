import { ReactNode } from "react";
import type React from "react";
import { cn } from "../utils/cn";

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("rounded-2xl border border-white/10 bg-white/[0.055] p-5 shadow-card backdrop-blur", className)}>{children}</section>;
}

export function Button({ children, className, variant = "primary", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "danger" }) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-emerald/60",
        variant === "primary" && "bg-emerald text-ink shadow-glow hover:bg-emerald/90",
        variant === "ghost" && "border border-white/10 bg-white/5 text-white hover:bg-white/10",
        variant === "danger" && "bg-wine text-white hover:bg-wine/85",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn("h-11 w-full rounded-xl border border-white/10 bg-ink/50 px-3 text-sm text-white outline-none transition focus:border-emerald/70", props.className)} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn("min-h-24 w-full rounded-xl border border-white/10 bg-ink/50 p-3 text-sm text-white outline-none transition focus:border-emerald/70", props.className)} />;
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={cn("h-11 rounded-xl border border-white/10 bg-ink/70 px-3 text-sm text-white outline-none focus:border-emerald/70", props.className)} />;
}

export function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <Card className="min-h-32">
      <p className="text-sm text-white/55">{label}</p>
      <p className="mt-3 text-3xl font-bold text-white">{value}</p>
      {sub && <p className="mt-2 text-sm text-white/50">{sub}</p>}
    </Card>
  );
}

export function Progress({ value, tone = "emerald" }: { value: number; tone?: "emerald" | "wine" }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-white/10">
      <div className={cn("h-full rounded-full transition-all", tone === "emerald" ? "bg-emerald" : "bg-wine")} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "green" | "red" | "neutral" | "blue" }) {
  return (
    <span className={cn(
      "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold",
      tone === "green" && "border-emerald/30 bg-emerald/15 text-emerald",
      tone === "red" && "border-wine/40 bg-wine/20 text-red-100",
      tone === "blue" && "border-sky-300/25 bg-sky-400/10 text-sky-100",
      tone === "neutral" && "border-white/10 bg-white/5 text-white/65",
    )}>{children}</span>
  );
}
