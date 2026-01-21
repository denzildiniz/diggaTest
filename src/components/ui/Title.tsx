import { HTMLAttributes } from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

type TitleLevel = "h1" | "h2" | "h3" | "h4";

interface TitleProps extends HTMLAttributes<HTMLHeadingElement> {
  title: string;
  as?: TitleLevel;
  className?: string;
}

export default function Title({
  title,
  as: Component = "h2",
  className,
  ...rest
}: TitleProps) {
  const baseStyles =
    "text-3xl md:text-4xl leading-[150%] font-semibold mb-3 tracking-[2%]";

  return (
    <Component
      className={twMerge(baseStyles, className)}
      aria-label={title}
      {...rest}
    >
      {title}
    </Component>
  );
}
