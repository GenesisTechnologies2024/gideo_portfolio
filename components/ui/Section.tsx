import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  padding?: "none" | "sm" | "md" | "lg" | "xl";
  background?: "default" | "surface" | "gradient";
}

const Section = forwardRef<HTMLElement, SectionProps>(
  ({ className, children, padding = "lg", background = "default", ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn(
          "relative",
          {
            "py-8": padding === "sm",
            "py-12": padding === "md",
            "py-16": padding === "lg",
            "py-24": padding === "xl",
            "py-0": padding === "none",
            "bg-brand-bg": background === "default",
            "bg-brand-surface": background === "surface",
            "bg-gradient-to-b from-brand-bg to-brand-surface": background === "gradient",
          },
          className
        )}
        {...props}
      >
        {children}
      </section>
    );
  }
);

Section.displayName = "Section";

export { Section };
