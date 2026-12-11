import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type ButtonVariant = "primary" | "dark" | "outline" | "outline-light" | "whatsapp" | "ghost";
export type ButtonSize = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold leading-tight text-center transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-out active:scale-[.97] disabled:pointer-events-none disabled:opacity-50 select-none";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-sarson text-asphalt hover:bg-[#ffc21a] shadow-[0_2px_0_var(--color-sarson-deep)]",
  dark: "bg-asphalt text-paper hover:bg-asphalt-2",
  outline: "border-[1.5px] border-asphalt text-asphalt hover:bg-asphalt hover:text-paper",
  "outline-light": "border-[1.5px] border-paper/70 text-paper hover:bg-paper hover:text-asphalt",
  whatsapp: "bg-whatsapp text-asphalt hover:bg-[#3ee07a]",
  ghost: "text-asphalt hover:bg-paper-2",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-12 px-5 text-[0.95rem]",
  lg: "min-h-14 px-7 text-base",
};

export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

type Common = { variant?: ButtonVariant; size?: ButtonSize; children: ReactNode; className?: string };

/** Internal navigation button */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  ...rest
}: Common & Omit<ComponentPropsWithoutRef<typeof Link>, "className" | "children">) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}

/** External / tel: / wa.me link styled as a button */
export function ButtonAnchor({
  variant,
  size,
  className,
  children,
  ...rest
}: Common & Omit<ComponentPropsWithoutRef<"a">, "className" | "children">) {
  return (
    <a className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </a>
  );
}
