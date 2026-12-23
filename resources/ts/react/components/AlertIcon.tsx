import clsx from "clsx";
import type { ComponentProps } from "react";

export default function AlertIcon({ className, ...props }: ComponentProps<"span">) {
    return <span {...props} className={clsx("el-alert-icon el-icon", className)} />;
}
