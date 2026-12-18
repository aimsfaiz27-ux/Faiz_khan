import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center border px-3 py-1 font-mono text-xs uppercase tracking-widest transition-colors duration-300",
  {
    variants: {
      variant: {
        default: "border-[#DAD6CF] bg-[#F3F0EB] text-[#1F1F1D]",
        sage: "border-[#A68A73] bg-[#A68A73] text-[#0D0F0E]",
        dark: "border-[#1F1F1D] bg-[#0D0F0E] text-[#F3F0EB]",
        outline: "border-[#DAD6CF] bg-transparent text-[#6C716E]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
