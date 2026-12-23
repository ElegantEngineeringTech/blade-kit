import clsx from "clsx";
import type { ComponentProps } from "react";

export default function AlertContent({ className, ...props }: ComponentProps<"div">) {
    return <div {...props} className={clsx("el-alert-content", className)} />;
}
