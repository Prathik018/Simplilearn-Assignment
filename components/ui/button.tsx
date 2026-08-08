import Link from "next/link";
import { cn } from "@/lib/cn";
import type { CtaLink } from "@/content/home";

const base =
  "inline-flex items-center justify-center gap-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<NonNullable<CtaLink["variant"]>, string> = {
  primary: "bg-brand-500 text-white hover:bg-brand-600 focus-visible:ring-brand-500",
  secondary:
    "bg-transparent text-brand-600 border border-brand-500 hover:bg-brand-500/5 focus-visible:ring-brand-500",
  ghost: "text-brand-500 hover:text-brand-600 hover:bg-silver focus-visible:ring-brand-500",
  link: "text-[#43b54b] hover:text-brand-600 underline-none focus-visible:ring-brand-500",
};

const sizes = {
  sm: "h-9 px-4 rounded-md",
  md: "h-10 px-5 rounded-md",
  lg: "h-[52px] px-8 rounded-[4px]",
} as const;

interface ButtonProps {
  cta: CtaLink;
  size?: keyof typeof sizes;
  className?: string;
}

export default function Button({ cta, size = "md", className }: ButtonProps) {
  const isLink = cta.variant === "link";

  const classes = cn(
    base,
    variants[cta.variant ?? "primary"],
    !isLink && sizes[size],
    className,
  );

  return (
    <Link href={cta.href} className={classes}>
      {cta.label}
      {cta.showArrow ? <span aria-hidden="true">{"→"}</span> : null}
    </Link>
  );
}