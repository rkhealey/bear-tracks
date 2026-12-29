import { cva, type VariantProps } from "class-variance-authority";
import { Pressable, type PressableProps, Text } from "react-native";

const button = cva(
  "items-center justify-center rounded-full active:opacity-80 disabled:opacity-40",
  {
    variants: {
      variant: {
        primary: "bg-foreground",
        secondary: "border border-foreground/20",
      },
      size: { sm: "h-11 px-4", md: "h-12 px-6" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

const label = cva("font-medium", {
  variants: {
    variant: { primary: "text-background", secondary: "text-foreground" },
    size: { sm: "text-sm", md: "text-base" },
  },
  defaultVariants: { variant: "primary", size: "md" },
});

type ButtonProps = Omit<PressableProps, "children"> &
  VariantProps<typeof button> & { children: string };

export function Button({
  variant,
  size,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      className={button({ variant, size, className })}
      {...props}
    >
      <Text className={label({ variant, size })}>{children}</Text>
    </Pressable>
  );
}
