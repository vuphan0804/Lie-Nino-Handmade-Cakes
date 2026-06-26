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
    "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-300 cursor-pointer focus:outline-none";

  const variantClass =
    variant === "primary"
      ? "bg-[#a8bba3] text-white hover:opacity-90 hover:-translate-y-0.5"
      : variant === "outline"
        ? "border border-[#a8bba3] bg-transparent text-[#a8bba3] hover:bg-[#a8bba3] hover:text-white"
        : variant === "ghost"
          ? "bg-transparent text-[#6f8668] hover:bg-gray-100"
          : "h-11 w-11 p-0 bg-transparent text-[#6f8668] hover:bg-gray-100";

  const sizeClass =
    variant === "icon"
      ? ""
      : size === "sm"
        ? "px-4 py-2 text-sm"
        : size === "lg"
          ? "px-8 py-4 text-lg"
          : "px-6 py-3 text-base";

  return (
    <button
      className={`${baseClass} ${variantClass} ${sizeClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
