import {
    autoUpdate,
    flip,
    offset,
    shift,
    useDismiss,
    useFloating,
    useInteractions,
    type FlipOptions,
    type OffsetOptions,
    type Placement,
    type ShiftOptions,
} from "@floating-ui/react";
import { createFocusTrap } from "focus-trap";
import { createPortal } from "react-dom";
import { useEffect, useId, useState, type HTMLAttributes, type ReactNode } from "react";
import clsx from "clsx";
import { useControllableState } from "./utils";

export type PopoverRenderProps = {
    trigger: Record<string, unknown>;
    show: () => void;
    hide: () => void;
    toggle: () => void;
    open: boolean;
};

// Like Vue's inheritAttrs: false, other attributes go to the floating element.
export type PopoverProps = Omit<HTMLAttributes<HTMLDivElement>, "children" | "role" | "popover"> & {
    children: (props: PopoverRenderProps) => ReactNode;
    popover: (props: Omit<PopoverRenderProps, "trigger">) => ReactNode;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    trap?: boolean;
    placement?: Placement;
    offset?: OffsetOptions;
    flip?: FlipOptions;
    shift?: ShiftOptions;
    animation?: false | string;
    backdrop?: boolean;
    role?: "dialog" | "menu" | "tooltip" | "listbox";
};

export default function Popover({
    children,
    popover,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    trap = true,
    placement: requestedPlacement = "bottom",
    offset: offsetOptions = 4,
    flip: flipOptions,
    shift: shiftOptions,
    animation = "default",
    backdrop = true,
    role = "dialog",
    className,
    style,
    ...attributes
}: PopoverProps) {
    const id = useId();
    const [open, setOpen] = useControllableState(openProp, defaultOpen, onOpenChange);
    const [floatingElement, setFloatingElement] = useState<HTMLDivElement | null>(null);

    const { refs, context, floatingStyles, placement, isPositioned } = useFloating({
        open,
        onOpenChange: (next) => setOpen(next),
        placement: requestedPlacement,
        middleware: [
            offset(offsetOptions),
            flip({ crossAxis: false, ...flipOptions }),
            shift(shiftOptions),
        ],
        whileElementsMounted: autoUpdate,
    });

    // Closes on Escape and on a press outside both the popover and its trigger.
    const dismiss = useDismiss(context);
    const { getReferenceProps, getFloatingProps } = useInteractions([dismiss]);

    const setFloating = (element: HTMLDivElement | null) => {
        refs.setFloating(element);
        setFloatingElement(element);
    };

    const show = () => setOpen(true);
    const hide = () => setOpen(false);
    const toggle = () => setOpen(!open);

    // Trap focus only once positioned, so focusing the first element cannot
    // scroll the page to where the popover sat before floating-ui placed it.
    useEffect(() => {
        if (!trap || !isPositioned || !floatingElement) return;

        const focusTrap = createFocusTrap(floatingElement, {
            allowOutsideClick: true,
            // Without it, a popover with nothing focusable inside throws.
            fallbackFocus: floatingElement,
        });
        focusTrap.activate();

        return () => {
            focusTrap.deactivate();
        };
    }, [floatingElement, isPositioned, trap]);

    const triggerAttrs = getReferenceProps({
        ref: refs.setReference,
        ...(role === "tooltip"
            ? { "aria-describedby": open ? id : undefined }
            : { "aria-haspopup": role, "aria-expanded": open, "aria-controls": id }),
    });

    return (
        <>
            {children({ trigger: triggerAttrs, show, hide, toggle, open })}
            {open &&
                createPortal(
                    <>
                        {backdrop && <div className="el-popover-backdrop" />}
                        <div
                            {...getFloatingProps(attributes)}
                            ref={setFloating}
                            className={clsx("el-popover", className)}
                            id={id}
                            role={role}
                            style={{ ...style, ...floatingStyles }}
                            data-placement={placement}
                            data-animation={animation || undefined}
                        >
                            {popover({ show, hide, toggle, open })}
                        </div>
                    </>,
                    document.body,
                )}
        </>
    );
}
