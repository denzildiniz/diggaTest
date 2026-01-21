import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

type ButtonVariant = "filled" | "outlined";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  className?: string;
}

export default function Button({
  variant = "filled",
  className,
  type = "button",
  disabled,
  ...rest
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center whitespace-nowrap text-[16px] leading-[150%] font-medium px-[22px] py-[8px] rounded-[88px] transition-all duration-200 focus:outline-none cursor-pointer";

  const variants: Record<ButtonVariant, string> = {
    filled:
      "bg-[var(--color-primary)] text-black border border-[var(--color-primary)] hover:opacity-90",
    outlined:
      "bg-transparent text-[var(--color-primary)] border border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-black",
  };

  return (
    <button
      type={type}
      className={twMerge(clsx(baseStyles, variants[variant], className))}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      {...rest}
    />
  );
}
