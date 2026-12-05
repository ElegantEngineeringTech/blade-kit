import { useCallback, useMemo, useState, type ComponentProps } from "react";
import clsx from "clsx";
import { RangeContext } from "./range-context";
import { renderSlot, useControllableState, type Slot } from "./utils";

type RangeContainerProps = Omit<ComponentProps<"div">, "children" | "defaultValue"> & {
    color?: string;
    value?: number;
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    children?: Slot<{ value: number | undefined; progress: number }>;
};

export default function RangeContainer({
    color = "black",
    value: valueProp,
    defaultValue,
    onValueChange,
    children,
    className,
    ...props
}: RangeContainerProps) {
    const [value, setValue] = useControllableState(valueProp, defaultValue, onValueChange);

    // Set by the Range inside the container.
    const [bounds, setBoundsState] = useState({ min: 0, max: 100, step: 1 });

    const setBounds = useCallback((min: number, max: number, step: number) => {
        setBoundsState((previous) =>
            previous.min === min && previous.max === max && previous.step === step
                ? previous
                : { min, max, step },
        );
    }, []);

    const { min, max, step } = bounds;

    const progress = useMemo(() => {
        const span = max - min;
        if (value === undefined || span <= 0) return 0;
        return Math.min(Math.max((value - min) / span, 0), 1);
    }, [value, min, max]);

    const ticks = useMemo(() => {
        if (!(step > 0)) return [];
        const count = Math.floor((max - min) / step) + 1;
        return Array.from(
            { length: Math.max(count, 0) },
            // Rounded to hide floating point noise with decimal steps.
            (_, i) => Math.round((min + i * step) * 1e9) / 1e9,
        );
    }, [min, max, step]);

    return (
        <RangeContext value={{ value, setValue, min, max, step, setBounds, progress, ticks }}>
            <div {...props} className={clsx("el-range-container", className)} data-color={color}>
                {renderSlot(children, { value, progress })}
            </div>
        </RangeContext>
    );
}
