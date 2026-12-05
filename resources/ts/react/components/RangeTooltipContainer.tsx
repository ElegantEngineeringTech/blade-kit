import type { ComponentProps, CSSProperties } from "react";
import clsx from "clsx";
import { useRange } from "./range-context";

export default function RangeTooltipContainer({
    children,
    className,
    style,
    ...props
}: ComponentProps<"div">) {
    const { progress } = useRange("RangeTooltipContainer");

    return (
        <div
            {...props}
            className={clsx("el-range-tooltip-container", className)}
            style={{ ...style, "--el-range-progress": progress } as CSSProperties}
        >
            <div className="el-range-tooltip-position">{children}</div>
        </div>
    );
}
