import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "outline";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: "bg-sq-blue text-sq-white hover:opacity-90",
  secondary: "bg-sq-white text-sq-black hover:opacity-90",
  outline: "border border-white/30 text-sq-white hover:border-white/60",
};

type CtaButtonProps = {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className">;

export default function CtaButton({ href, variant = "primary", className, children, ...rest }: CtaButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${VARIANT_CLASSES[variant]} ${className ?? ""}`}
      {...rest}
    >
      {children}
    </Link>
  );
}
