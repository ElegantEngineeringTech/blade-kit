import clsx from "clsx";
import type { ComponentProps } from "react";

/** Takes two icons: the second one replaces the first one while `copied` */
export default function ButtonCopyIcon({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            {...props}
            className={clsx("el-button-icon el-button-copy-icon el-icon", className)}
        />
    );
}
