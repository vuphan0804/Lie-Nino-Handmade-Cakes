import { forwardRef, InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`
          w-full
          rounded-xl
          border
          border-[var(--color-border)]
          bg-white

          px-4
          py-3

          text-base
          text-[var(--color-text)]

          outline-none

          transition-all
          duration-300

          placeholder:text-gray-400

          focus:border-[var(--color-primary)]
          focus:ring-2
          focus:ring-[var(--color-primary)]
          focus:ring-opacity-20

          ${className}
        `}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";

export default Input;
