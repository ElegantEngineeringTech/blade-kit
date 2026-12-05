import type { ComponentProps } from "react";
import clsx from "clsx";
import { useRange } from "./range-context";
import { renderSlot, type Slot } from "./utils";

type RangeTooltipProps = Omit<ComponentProps<"div">, "children"> & {
    children?: Slot<{ value: number | undefined }>;
};

export default function RangeTooltip({ children, className, ...props }: RangeTooltipProps) {
    const { value } = useRange("RangeTooltip");

    return (
        <div {...props} className={clsx("el-range-tooltip", className)}>
            {renderSlot(children, { value }, <span>{value}</span>)}
        </div>
    );
}
