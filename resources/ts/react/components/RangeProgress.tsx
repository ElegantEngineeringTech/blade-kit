import type { ComponentProps, CSSProperties } from "react";
import clsx from "clsx";
import { useRange } from "./range-context";

export default function RangeProgress({ className, style, ...props }: ComponentProps<"div">) {
    const { progress } = useRange("RangeProgress");

    return (
        <div
            {...props}
            className={clsx("el-range-progress", className)}
            style={{ ...style, "--el-range-progress": progress } as CSSProperties}
        />
    );
}
