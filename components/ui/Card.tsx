import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`
        rounded-3xl
        transition-all
        duration-500
        ease-out

        ${className}
      `}
    >
      {children}
    </div>
  );
}
