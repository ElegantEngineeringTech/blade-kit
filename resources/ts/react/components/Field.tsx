import type { ComponentProps } from "react";
import clsx from "clsx";

export default function Field({ className, ...props }: ComponentProps<"div">) {
    return <div {...props} className={clsx("flex flex-col gap-1.5", className)} />;
}
