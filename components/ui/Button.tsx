import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost" | "icon";
  size?: "sm" | "md" | "lg";
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const baseClass =
    "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-300 ease-out cursor-pointer focus:outline-none";

  const variantClasses = {
    primary:
      "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)]",

    outline:
      "border border-[var(--color-border)] bg-transparent text-[var(--color-primary)] hover:bg-[var(--color-background)] hover:border-[var(--color-primary)]",

    ghost:
      "bg-transparent text-[var(--color-primary)] hover:bg-[var(--color-background)]",

    icon: "",
  };

  const sizeClasses = {
    sm: "h-10 px-5 text-sm",
    md: "h-12 px-8 text-base",
    lg: "h-14 px-10 text-lg",
  };

  return (
    <button
      className={`
        ${baseClass}
        ${variantClasses[variant]}
        ${variant !== "icon" ? sizeClasses[size] : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
