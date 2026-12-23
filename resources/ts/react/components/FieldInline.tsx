import type { ComponentProps } from "react";
import clsx from "clsx";

export default function FieldInline({ className, ...props }: ComponentProps<"div">) {
    return <div {...props} className={clsx("flex items-start gap-1.5", className)} />;
}
