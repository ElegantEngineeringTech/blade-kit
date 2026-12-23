import { useId, type ComponentProps } from "react";
import clsx from "clsx";
import { AccordionContext } from "./accordion-context";
import { renderSlot, useControllableState, type Slot } from "./utils";

export type AccordionTrigger = {
    onClick: () => void;
    "aria-expanded": boolean;
    "aria-controls": string;
};

type AccordionProps = Omit<ComponentProps<"div">, "children"> & {
    expanded?: boolean;
    defaultExpanded?: boolean;
    onExpandedChange?: (expanded: boolean) => void;
    children?: Slot<{ expanded: boolean; toggle: () => void; trigger: AccordionTrigger }>;
};

export default function Accordion({
    expanded: expandedProp,
    defaultExpanded = false,
    onExpandedChange,
    children,
    className,
    ...props
}: AccordionProps) {
    const id = useId();
    const [expanded, setExpanded] = useControllableState(
        expandedProp,
        defaultExpanded,
        onExpandedChange,
    );

    const toggle = () => setExpanded(!expanded);

    const trigger: AccordionTrigger = {
        onClick: toggle,
        "aria-expanded": expanded,
        "aria-controls": id,
    };

    return (
        <AccordionContext value={{ expanded, setExpanded, toggle, id }}>
            <div {...props} className={clsx("el-accordion", className)}>
                {renderSlot(children, { expanded, toggle, trigger })}
            </div>
        </AccordionContext>
    );
}
