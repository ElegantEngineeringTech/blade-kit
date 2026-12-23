import type { ComponentProps } from "react";
import clsx from "clsx";
import { useRange } from "./range-context";
import { renderSlot, type Slot } from "./utils";

type RangeTooltipContentProps = Omit<ComponentProps<"div">, "children"> & {
    children?: Slot<{ value: number | undefined }>;
};

export default function RangeTooltipContent({
    children,
    className,
    ...props
}: RangeTooltipContentProps) {
    const { value } = useRange("RangeTooltipContent");

    return (
        <div {...props} className={clsx("el-range-tooltip-content", className)}>
            {renderSlot(children, { value }, <span>{value}</span>)}
        </div>
    );
}
