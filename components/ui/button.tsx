"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "lg";
};

const variants = {
  default: "bg-basin text-white hover:bg-ink",
  outline: "border border-ink/15 bg-white text-ink hover:border-basin hover:text-basin",
  ghost: "bg-transparent text-ink hover:bg-ink/5"
};

const sizes = {
  sm: "h-10 px-4 text-sm",
  lg: "h-12 px-5 text-base"
};

export function Button({ asChild, variant = "default", size = "sm", className, children, ...props }: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-extrabold transition-colors duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className
  );

  if (asChild && React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      className: cn(classes, children.props.className)
    });
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
