"use client";

import React from "react";
import clsx from "clsx";
import { BadgeProps, BadgeVariant } from "@/types";

const variantClasses: Record<BadgeVariant, string> = {
  concert:
    "bg-[var(--color-danger)]/40 text-[var(--color-primary-soft)] border border-[var(--color-danger)]",
  show: "bg-[var(--color-warning)]/30 text-[var(--color-warning)] border border-[var(--color-warning)]",
  club: "bg-[var(--color-info-soft)]/30 text-[var(--color-info)] border border-[var(--color-info)]",
  dance:
    "bg-[var(--color-success)]/30 text-[var(--color-success-soft)] border border-[var(--color-success-soft)]",
};

export default function Badge({
  label,
  variant = "dance",
  className,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-[10px] py-[2px] text-xs font-medium leading-[150%] backdrop-blur-sm",
        variantClasses[variant],
        className,
      )}
      role="status"
      aria-label={label}
    >
      {label}
    </span>
  );
}
