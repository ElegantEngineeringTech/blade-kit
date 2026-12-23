import clsx from "clsx";
import type { ComponentProps } from "react";

export default function ButtonContent({ className, ...props }: ComponentProps<"span">) {
    return <span {...props} className={clsx("el-button-content", className)} />;
}
