import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "danger" | "white";
  size?: "sm" | "md" | "lg";
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap";

  const sizes = {
    sm: "h-9 min-h-[2.25rem] px-4 text-sm",
    md: "h-11 min-h-[2.75rem] px-6 py-2.5 text-sm",
    lg: "h-12 min-h-[3rem] px-8 py-3 text-base",
  } as const;

  const styles = {
    primary:
      "bg-primary text-white hover:bg-blue-700 active:bg-blue-800 shadow-md hover:shadow-lg",
    secondary:
      "bg-accent text-white hover:bg-teal-600 active:bg-teal-700 shadow-md hover:shadow-lg",
    ghost: "bg-transparent text-gray-700 hover:bg-gray-100 active:bg-gray-200",
    outline:
      "border-2 border-primary text-primary bg-white hover:bg-primary/5 active:bg-primary/10",
    danger:
      "bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-md hover:shadow-lg",
    white:
      "bg-white text-primary hover:bg-gray-50 active:bg-gray-100 shadow-md hover:shadow-lg",
  } as const;

  return (
    <button
      className={clsx(base, sizes[size], styles[variant], className)}
      {...props}
    />
  );
}
