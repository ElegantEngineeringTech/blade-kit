import { useCallback, useContext, useEffect, useRef, type ComponentProps } from "react";
import clsx from "clsx";
import { RangeContext } from "./range-context";
import { assignRef, useControllableState } from "./utils";

type RangeProps = Omit<
    ComponentProps<"input">,
    "type" | "value" | "defaultValue" | "min" | "max" | "step"
> & {
    min?: number | string;
    max?: number | string;
    step?: number | string;
    color?: string;
    value?: number;
    defaultValue?: number;
    onValueChange?: (value: number) => void;
};

export default function Range({
    ref,
    min = 0,
    max = 100,
    step = 1,
    color = "black",
    value: valueProp,
    defaultValue,
    onValueChange,
    onChange,
    className,
    ...props
}: RangeProps) {
    const input = useRef<HTMLInputElement>(null);

    // Inside a RangeContainer the container owns the value, so progress, ticks
    // and tooltip can follow it. A value on the Range itself is kept in sync.
    const container = useContext(RangeContext);
    const [own, setOwn] = useControllableState(valueProp, defaultValue, onValueChange);

    const value = container ? container.value : own;
    const setValue = container ? container.setValue : setOwn;

    const setBounds = container?.setBounds;
    useEffect(() => {
        setBounds?.(Number(min), Number(max), Number(step));
    }, [setBounds, min, max, step]);

    // On mount: hand the Range's value to a container that has none, and without
    // any value share the one the browser picks, the midpoint.
    useEffect(() => {
        if (value !== undefined || !input.current) return;
        setValue(own ?? input.current.valueAsNumber);
    }, []);

    // Range value → container, when it changes after mount.
    const previousProp = useRef(valueProp);
    useEffect(() => {
        if (container && valueProp !== undefined && valueProp !== previousProp.current) {
            container.setValue(valueProp);
        }
        previousProp.current = valueProp;
    }, [container, valueProp]);

    // Container value → Range, whoever changed it.
    const containerValue = container?.value;
    const previousContainerValue = useRef(containerValue);
    useEffect(() => {
        if (containerValue === previousContainerValue.current) return;
        previousContainerValue.current = containerValue;
        if (containerValue !== undefined && containerValue !== valueProp) {
            onValueChange?.(containerValue);
        }
    }, [containerValue, valueProp, onValueChange]);

    const setInput = useCallback(
        (element: HTMLInputElement | null) => {
            input.current = element;
            assignRef(ref, element);
        },
        [ref],
    );

    return (
        <input
            {...props}
            ref={setInput}
            className={clsx("el-range", className)}
            type="range"
            min={min}
            max={max}
            step={step}
            // Empty while unset: the browser shows the midpoint, and the input stays controlled.
            value={value ?? ""}
            data-color={color}
            onChange={(event) => {
                setValue(event.currentTarget.valueAsNumber);
                onChange?.(event);
            }}
        />
    );
}
