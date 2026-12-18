import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap border text-sm font-medium tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E503B] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border-[#0D0F0E] bg-[#0D0F0E] text-[#F3F0EB] hover:border-[#6E503B]",
        sage: "border-[#A68A73] bg-[#A68A73] text-[#0D0F0E] hover:border-[#6E503B]",
        outline:
          "border-[#1F1F1D] bg-transparent text-[#1F1F1D] hover:border-[#6E503B] hover:text-[#F3F0EB]",
        outlineLight:
          "border-[#F3F0EB] bg-transparent text-[#F3F0EB] hover:border-[#A68A73] hover:text-[#0D0F0E]",
        ghost:
          "border-transparent bg-transparent text-[#1F1F1D] hover:text-[#6E503B]",
      },
      size: {
        default: "h-11 px-6 py-2.5",
        sm: "h-9 px-4 py-1.5 text-xs",
        lg: "h-13 px-8 py-3.5 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  wipeAxis?: "x" | "y" | "none";
}

const wipeColorMap = {
  default: "bg-[#6E503B]",
  sage: "bg-[#6E503B]",
  outline: "bg-[#6E503B]",
  outlineLight: "bg-[#A68A73]",
  ghost: "bg-transparent",
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size, wipeAxis = "y", children, ...props }, ref) => {
    const resolvedVariant = variant ?? "default";
    const wipeBg = wipeColorMap[resolvedVariant];

    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {wipeAxis !== "none" && resolvedVariant !== "ghost" && (
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 z-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              wipeBg,
              wipeAxis === "y"
                ? "origin-bottom scale-y-0 group-hover:scale-y-100"
                : "origin-left scale-x-0 group-hover:scale-x-100"
            )}
          />
        )}
        <span className="relative z-10 inline-flex items-center gap-2 transition-colors duration-300">
          {children}
        </span>
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
