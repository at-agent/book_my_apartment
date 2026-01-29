"use client";

import { HTMLAttributes, forwardRef } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "bordered" | "flat";
  padding?: "none" | "sm" | "md" | "lg";
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className = "", variant = "default", padding = "md", children, ...props }, ref) => {
    const baseStyles = "bg-surface rounded-[var(--radius-card)] overflow-hidden";
    
    // Anthropic-style cards: subtle shadows, refined borders
    const variants = {
      default: "shadow-[var(--shadow-card)] border border-border/50",
      elevated: "shadow-[var(--shadow-elevated)]",
      bordered: "border border-border",
      flat: "border border-border/30",
    };

    const paddings = {
      none: "",
      sm: "p-4",
      md: "p-5",
      lg: "p-6",
    };

    return (
      <div
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${paddings[padding]} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export default Card;
