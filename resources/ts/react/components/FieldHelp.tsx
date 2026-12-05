import type { ComponentProps } from "react";
import clsx from "clsx";

export default function FieldHelp({ className, ...props }: ComponentProps<"p">) {
    return <p {...props} className={clsx("text-sm text-gray-600 [&_a]:underline", className)} />;
}
