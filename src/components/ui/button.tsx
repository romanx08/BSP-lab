import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#6F9CAF] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 cursor-pointer select-none [&>svg]:transition-transform [&>svg]:duration-200 group-hover:[&>svg.lucide-arrow-right]:translate-x-0.5 group-hover:[&>svg.lucide-chevron-right]:translate-x-0.5 group-hover:[&>svg.lucide-arrow-left]:-translate-x-0.5 group-hover:[&>svg.lucide-chevron-left]:-translate-x-0.5",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border border-[var(--btn-primary-bg)] shadow-[0_1px_3px_rgba(0,0,0,0.25)] hover:bg-[var(--btn-primary-hover)] hover:border-[var(--btn-primary-hover)] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.35)] active:translate-y-0 active:scale-[0.98]",
        secondary:
          "bg-[var(--btn-secondary-bg)] text-[var(--btn-secondary-text)] border border-[var(--btn-secondary-border)] backdrop-blur-sm hover:border-[#6F9CAF] hover:bg-[var(--btn-secondary-hover)] hover:-translate-y-0.5 hover:shadow-[0_2px_8px_rgba(0,0,0,0.25)] active:translate-y-0 active:scale-[0.98]",
        outline:
          "border border-[var(--border-color)] bg-transparent text-[var(--text-primary)] hover:border-[#6F9CAF] hover:bg-[var(--bg-hover)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
        ghost:
          "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] active:scale-[0.98]",
        destructive:
          "bg-red-600 text-white border border-red-600 hover:bg-red-700 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
        link: "text-[#6F9CAF] underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-10 px-5 text-sm",
        sm: "h-8 px-3.5 text-xs",
        lg: "h-11 px-6 text-sm",
        icon: "h-8.5 w-8.5 p-0 shrink-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = "Button"

export { Button, buttonVariants }
