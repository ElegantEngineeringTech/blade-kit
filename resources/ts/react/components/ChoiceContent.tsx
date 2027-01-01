import clsx from "clsx";
import type { ComponentProps } from "react";

export default function ChoiceContent({ className, ...props }: ComponentProps<"span">) {
    return <span {...props} className={clsx("el-choice-content", className)} />;
}
