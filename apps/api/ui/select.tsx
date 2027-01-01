import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

const select = cva(
  "w-full rounded-full border border-foreground/20 bg-background text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:opacity-40",
  {
    variants: {
      selectSize: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-base",
      },
    },
    defaultVariants: { selectSize: "md" },
  },
);

type SelectProps = ComponentProps<"select"> &
  VariantProps<typeof select> & {
    options: readonly { id: string; label: string }[];
  };

export function Select({
  options,
  selectSize,
  className,
  ...props
}: SelectProps) {
  return (
    <select className={select({ selectSize, className })} {...props}>
      {options.map(({ id, label }) => (
        <option key={id} value={id}>
          {label}
        </option>
      ))}
    </select>
  );
}
