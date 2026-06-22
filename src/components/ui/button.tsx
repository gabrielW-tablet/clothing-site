import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, children, disabled, ...props }, ref) => {
    const variants = {
      primary: "bg-luxury-black text-white hover:bg-luxury-gray border border-luxury-black",
      secondary: "bg-gold text-white hover:bg-gold-dark border border-gold",
      outline: "bg-transparent text-luxury-black border border-luxury-black hover:bg-luxury-black hover:text-white",
      ghost: "bg-transparent text-luxury-black hover:bg-gray-100",
      danger: "bg-red-600 text-white hover:bg-red-700 border border-red-600",
    };

    const sizes = {
      sm: "px-4 py-2 text-xs tracking-wider",
      md: "px-6 py-3 text-sm tracking-widest",
      lg: "px-8 py-4 text-sm tracking-widest",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "inline-flex items-center justify-center font-medium uppercase transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {loading ? (
          <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
