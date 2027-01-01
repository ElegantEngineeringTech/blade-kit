import clsx from "clsx";
import type { ComponentProps } from "react";

export default function ChoiceControl({ className, ...props }: ComponentProps<"label">) {
    return <label {...props} className={clsx("el-choice-control", className)} />;
}
