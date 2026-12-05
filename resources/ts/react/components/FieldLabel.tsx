import type { ComponentProps } from "react";
import clsx from "clsx";

export default function FieldLabel({ className, ...props }: ComponentProps<"label">) {
    return <label {...props} className={clsx("block font-bold [&_a]:underline", className)} />;
}
