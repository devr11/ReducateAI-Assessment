import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "light" | "outline";
  children: ReactNode;
};

const variants = {
  primary: "bg-accent text-white shadow-glow hover:-translate-y-1 hover:bg-[#d93b55]",
  secondary: "border border-white/35 bg-white/10 text-white hover:-translate-y-1 hover:bg-white/18",
  light: "bg-white text-primary hover:-translate-y-1 hover:bg-light",
  outline: "border border-white/55 text-white hover:-translate-y-1 hover:bg-white/12",
};

export function Button({ className, variant = "primary", children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "interactive inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-bold transition duration-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: keyof typeof variants;
  children: ReactNode;
};

export function LinkButton({ className, variant = "primary", children, ...props }: LinkButtonProps) {
  return (
    <a
      className={cn(
        "interactive inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-bold transition duration-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
