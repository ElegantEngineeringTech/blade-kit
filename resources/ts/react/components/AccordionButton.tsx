import type { ComponentProps } from "react";
import clsx from "clsx";
import Button from "./Button";
import { useAccordion } from "./accordion-context";
import { renderSlot, type Slot } from "./utils";

type AccordionButtonProps = Omit<ComponentProps<typeof Button>, "children"> & {
    children?: Slot<{ expanded: boolean }>;
};

export default function AccordionButton({
    color = "transparent",
    children,
    className,
    onClick,
    ...props
}: AccordionButtonProps) {
    const { expanded, toggle, id } = useAccordion("AccordionButton");

    return (
        <Button
            {...props}
            color={color}
            className={clsx("el-accordion-button", className)}
            aria-expanded={expanded}
            aria-controls={id}
            onClick={(event) => {
                onClick?.(event);
                toggle();
            }}
        >
            {renderSlot(children, { expanded })}
        </Button>
    );
}
