import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-primary/10 bg-white shadow-soft transition duration-300 hover:-translate-y-2 hover:border-accent/45 hover:shadow-glow",
        className,
      )}
    >
      {children}
    </div>
  );
}
