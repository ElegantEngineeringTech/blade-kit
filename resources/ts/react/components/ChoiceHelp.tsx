import clsx from "clsx";
import type { ComponentProps } from "react";

export default function ChoiceHelp({ className, ...props }: ComponentProps<"span">) {
    return <span {...props} className={clsx("el-choice-help", className)} />;
}
