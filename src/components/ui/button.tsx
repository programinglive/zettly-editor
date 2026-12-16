import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ring-offset-background",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        toolbar:
          "bg-transparent text-muted-foreground shadow-none hover:bg-primary/10 hover:text-primary focus-visible:ring-primary/60 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground",
      },
      size: {
        default: "h-9 px-4 py-2",
        // A11Y-05: icon-only buttons meet the 44px platform touch
        // guidance by default; dense surfaces opt into icon-sm.
        icon: "h-11 w-11",
        "icon-sm": "h-9 w-9",
        sm: "h-8 rounded-md px-3",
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
  asChild?: boolean;
}

/**
 * @zettly-code ZC-ZET-EDITOR-A11Y-05-001
 * @purpose Shared shadcn-style Button primitive for editor surfaces.
 * @bug-fix A11Y-05: the icon size was 36px, below 44px platform touch guidance.
 * @root-cause The icon size reused the 36px default height (h-9 w-9) with no compact escape hatch, so enlarging it would have forced every icon button to 44px.
 * @fix icon is now h-11 w-11 (44px) and the previous geometry lives on as the explicit icon-sm size; default/sm sizes and color variants unchanged. Usage audit: no size=icon call sites in src/example and Button is not exported from the package index, so this is non-breaking.
 * @tests button.test.tsx: icon 44px, icon-sm compact, default/sm unchanged (red first, then green).
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
