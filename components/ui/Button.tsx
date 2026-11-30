import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light";
  size?: "default" | "small";
  showArrow?: boolean;
  className?: string;
};

const variants = {
  primary: "bg-charcoal text-ivory hover:bg-champagne hover:text-charcoal",
  outline:
    "border border-charcoal/40 text-charcoal hover:bg-charcoal hover:text-ivory",
  light: "border border-ivory/60 text-ivory hover:bg-ivory hover:text-charcoal",
};

const sizes = {
  default: "px-7 py-4 text-[10px]",
  small: "px-5 py-3 text-[9px]",
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "default",
  showArrow = true,
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex w-fit items-center justify-center gap-4 font-medium uppercase tracking-[0.16em] transition-all duration-300 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}

      {showArrow && (
        <ArrowUpRight
          size={15}
          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      )}
    </Link>
  );
}
