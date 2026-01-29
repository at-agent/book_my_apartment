"use client";

import { HTMLAttributes, forwardRef } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "secondary" | "success" | "warning" | "outline" | "dark";
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className = "", variant = "primary", children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium";
    
    // Anthropic-style badges: subtle, refined
    const variants = {
      primary: "bg-primary text-white",
      dark: "bg-dark text-white",
      secondary: "bg-primary-light text-dark",
      success: "bg-emerald-50 text-emerald-700",
      warning: "bg-amber-50 text-amber-700",
      outline: "border border-border text-text-secondary bg-surface",
    };

    return (
      <span
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";

export default Badge;
