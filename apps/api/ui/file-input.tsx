import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";

const fileInput = cva(
  "w-full rounded-2xl border border-dashed border-foreground/30 p-4 text-foreground file:mr-4 file:h-9 file:cursor-pointer file:rounded-full file:border-0 file:bg-foreground/10 file:px-4 file:text-sm file:font-medium file:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:opacity-40",
);

type FileInputProps = Omit<ComponentProps<"input">, "type">;

export function FileInput({ className, ...props }: FileInputProps) {
  return <input type="file" className={fileInput({ className })} {...props} />;
}
