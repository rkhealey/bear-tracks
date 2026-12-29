import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

const textInput = cva(
  "w-full rounded-full border border-foreground/20 bg-background text-foreground placeholder:text-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:opacity-40",
  {
    variants: {
      inputSize: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-base",
      },
    },
    defaultVariants: { inputSize: "md" },
  },
);

type TextInputProps = ComponentProps<"input"> & VariantProps<typeof textInput>;

export function TextInput({ inputSize, className, ...props }: TextInputProps) {
  return <input className={textInput({ inputSize, className })} {...props} />;
}
