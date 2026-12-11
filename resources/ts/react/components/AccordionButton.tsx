import type { ComponentProps } from "react";
import clsx from "clsx";
import Button from "./Button";
import { useAccordion } from "./accordion-context";
import { renderSlot, type Slot } from "./utils";

type ExpandedSlot = Slot<{ expanded: boolean }>;

type AccordionButtonProps = Omit<
    ComponentProps<typeof Button>,
    "children" | "before" | "icon" | "iconRight" | "loader" | "after"
> & {
    children?: ExpandedSlot;
    before?: ExpandedSlot;
    icon?: ExpandedSlot;
    iconRight?: ExpandedSlot;
    loader?: ExpandedSlot;
    after?: ExpandedSlot;
};

export default function AccordionButton({
    children,
    before,
    icon,
    iconRight,
    loader,
    after,
    className,
    onClick,
    ...props
}: AccordionButtonProps) {
    const { expanded, toggle, id } = useAccordion("AccordionButton");
    const slotProps = { expanded };

    return (
        <Button
            {...props}
            className={clsx("el-accordion-button", className)}
            aria-expanded={expanded}
            aria-controls={id}
            onClick={(event) => {
                onClick?.(event);
                toggle();
            }}
            before={renderSlot(before, slotProps)}
            icon={renderSlot(icon, slotProps)}
            iconRight={renderSlot(iconRight, slotProps)}
            loader={renderSlot(loader, slotProps)}
            after={renderSlot(after, slotProps)}
        >
            {renderSlot(children, slotProps)}
        </Button>
    );
}
