import clsx from "clsx";
import type { ComponentProps } from "react";

export default function ButtonLoader({ className, ...props }: ComponentProps<"span">) {
    return <span {...props} className={clsx("el-button-loader", className)} />;
}
