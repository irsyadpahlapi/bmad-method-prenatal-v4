import clsx from "clsx";
import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "bordered" | "elevated";
};

export function Card({
  variant = "default",
  className,
  children,
  ...props
}: CardProps) {
  const styles = {
    default: "bg-white rounded-xl p-6",
    bordered:
      "bg-white border border-gray-200 rounded-xl p-6 hover:border-primary/30 transition-colors",
    elevated:
      "bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow",
  } as const;

  return (
    <div className={clsx(styles[variant], className)} {...props}>
      {children}
    </div>
  );
}
