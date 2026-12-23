import type { ComponentProps, CSSProperties } from "react";
import clsx from "clsx";
import { useRange } from "./range-context";

export default function RangeTooltip({
    children,
    className,
    style,
    ...props
}: ComponentProps<"div">) {
    const { progress } = useRange("RangeTooltip");

    return (
        <div
            {...props}
            className={clsx("el-range-tooltip", className)}
            style={{ ...style, "--el-range-progress": progress } as CSSProperties}
        >
            <div className="el-range-tooltip-position">{children}</div>
        </div>
    );
}
