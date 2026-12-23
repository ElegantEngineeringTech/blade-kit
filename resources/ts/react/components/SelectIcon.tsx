import type { ComponentProps } from "react";
import clsx from "clsx";

export default function SelectIcon({ className, ...props }: ComponentProps<"span">) {
    return <span {...props} className={clsx("el-select-icon el-icon", className)} />;
}
