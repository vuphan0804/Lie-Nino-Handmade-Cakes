import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`
        overflow-hidden
        rounded-3xl

        bg-white

        transition-all
        duration-300

        hover:-translate-y-1
        hover:shadow-xl

        ${className}
      `}
    >
      {children}
    </div>
  );
}
