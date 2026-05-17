import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold", className)}>
      {children}
    </span>
  );
}
