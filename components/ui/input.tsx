import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full border border-[#DAD6CF] bg-[#F3F0EB] px-3 py-2 text-sm text-[#1F1F1D] placeholder:text-[#6C716E] focus-visible:border-[#6E503B] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#6E503B] disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
