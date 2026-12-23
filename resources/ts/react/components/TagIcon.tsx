import clsx from "clsx";
import type { ComponentProps } from "react";

export default function TagIcon({ className, ...props }: ComponentProps<"span">) {
    return <span {...props} className={clsx("el-tag-icon el-icon", className)} />;
}
