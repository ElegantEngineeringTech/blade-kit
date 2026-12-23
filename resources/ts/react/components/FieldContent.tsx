import type { ComponentProps } from "react";
import clsx from "clsx";

export default function FieldContent({ className, ...props }: ComponentProps<"div">) {
    return <div {...props} className={clsx("mr-auto", className)} />;
}
