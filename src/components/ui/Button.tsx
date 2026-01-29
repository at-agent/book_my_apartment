"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", size = "md", fullWidth = false, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-[var(--radius-button)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dark disabled:opacity-50 disabled:cursor-not-allowed";
    
    // Anthropic-style buttons: primary is dark/black, accent uses coral
    const variants = {
      primary: "bg-dark text-white hover:bg-dark/90 active:scale-[0.98]",
      accent: "bg-primary text-white hover:bg-primary-dark active:scale-[0.98]",
      secondary: "bg-primary-light text-dark hover:bg-border active:scale-[0.98]",
      outline: "border border-border text-dark hover:bg-primary-light active:scale-[0.98]",
      ghost: "text-text-secondary hover:text-text hover:bg-primary-light active:scale-[0.98]",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-5 py-2.5 text-sm",
      lg: "px-6 py-3 text-base",
    };

    const widthClass = fullWidth ? "w-full" : "";

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
