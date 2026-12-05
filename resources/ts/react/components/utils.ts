import { useCallback, useState, type ReactNode, type Ref } from "react";

/**
 * React's counterpart of Vue's defineModel: controlled when value is defined,
 * otherwise owns its state, starting at defaultValue. onChange runs on every
 * change in both modes, and not when the value is set to what it already is.
 */
export function useControllableState<T>(
    value: T | undefined,
    defaultValue: T,
    onChange?: (value: T) => void,
): [T, (next: T) => void];
export function useControllableState<T>(
    value: T | undefined,
    defaultValue: T | undefined,
    onChange?: (value: T) => void,
): [T | undefined, (next: T) => void];
export function useControllableState<T>(
    value: T | undefined,
    defaultValue: T | undefined,
    onChange?: (value: T) => void,
): [T | undefined, (next: T) => void] {
    const [internal, setInternal] = useState(defaultValue);
    const controlled = value !== undefined;
    const current = controlled ? value : internal;

    const setValue = useCallback(
        (next: T) => {
            if (Object.is(next, current)) return;
            if (!controlled) setInternal(next);
            onChange?.(next);
        },
        [controlled, current, onChange],
    );

    return [current, setValue];
}

/**
 * A Vue scoped slot as a prop: either content, or a function of the slot props.
 * Undefined falls back to the slot's default content.
 */
export type Slot<P> = ReactNode | ((props: P) => ReactNode);

export function renderSlot<P>(slot: Slot<P>, props: P, fallback?: ReactNode): ReactNode {
    if (slot === undefined) return fallback;
    return typeof slot === "function" ? slot(props) : slot;
}

/** Points a ref passed by the user at an element the component also keeps a ref to. */
export function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
    if (typeof ref === "function") ref(value);
    else if (ref) ref.current = value;
}
