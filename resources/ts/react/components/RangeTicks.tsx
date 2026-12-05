import type { ComponentProps } from "react";
import clsx from "clsx";
import { useRange } from "./range-context";
import { renderSlot, type Slot } from "./utils";

type RangeTicksProps = Omit<ComponentProps<"div">, "children"> & {
    children?: Slot<{ ticks: number[] }>;
};

export default function RangeTicks({ children, className, ...props }: RangeTicksProps) {
    const { ticks } = useRange("RangeTicks");

    return (
        <div {...props} className={clsx("el-range-ticks", className)}>
            {renderSlot(
                children,
                { ticks },
                ticks.map((tick) => <div key={tick} data-value={tick} />),
            )}
        </div>
    );
}
