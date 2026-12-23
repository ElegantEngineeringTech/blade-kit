import clsx from "clsx";
import type { ComponentProps } from "react";

export default function ButtonIcon({ className, ...props }: ComponentProps<"span">) {
    return <span {...props} className={clsx("el-button-icon el-icon", className)} />;
}
