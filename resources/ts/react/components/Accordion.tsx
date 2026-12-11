import { useId, useLayoutEffect, useRef, type ComponentProps } from "react";
import clsx from "clsx";
import AccordionButton from "./AccordionButton";
import { AccordionContext } from "./accordion-context";
import { renderSlot, useControllableState, type Slot } from "./utils";

export type AccordionTrigger = {
    onClick: () => void;
    "aria-expanded": boolean;
    "aria-controls": string;
};

type AccordionProps = Omit<ComponentProps<"div">, "children"> & {
    /**
     * A string renders the default full-width AccordionButton, without an icon.
     * Anything else replaces it, like Vue's button slot.
     */
    button?: Slot<{ expanded: boolean; toggle: () => void; trigger: AccordionTrigger }>;
    expanded?: boolean;
    defaultExpanded?: boolean;
    onExpandedChange?: (expanded: boolean) => void;
    children?: Slot<{ expanded: boolean; toggle: () => void }>;
};

export default function Accordion({
    button,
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
    const content = useRef<HTMLDivElement>(null);

    const toggle = () => setExpanded(!expanded);

    const trigger: AccordionTrigger = {
        onClick: toggle,
        "aria-expanded": expanded,
        "aria-controls": id,
    };

    // React only knows hidden as a boolean and has no onBeforeMatch: upgrade the
    // attribute to until-found and listen to beforematch on the element itself.
    useLayoutEffect(() => {
        const element = content.current;
        if (!element) return;

        if (!expanded) element.setAttribute("hidden", "until-found");

        const onBeforeMatch = () => setExpanded(true);
        element.addEventListener("beforematch", onBeforeMatch);

        return () => element.removeEventListener("beforematch", onBeforeMatch);
    }, [expanded, setExpanded]);

    return (
        <AccordionContext value={{ expanded, toggle, id }}>
            <div {...props} className={clsx("el-accordion", className)}>
                {typeof button === "string"
                    ? button && (
                          <AccordionButton className="w-full font-semibold">
                              {button}
                          </AccordionButton>
                      )
                    : renderSlot(button, { expanded, toggle, trigger })}

                {/*
                    The collapse is pure CSS (see accordion.css), driven by the hidden attribute.

                    hidden="until-found" hides collapsed content with content-visibility: hidden,
                    which keeps it out of the tab order and accessibility tree but lets find in
                    page (and links to an id inside) match it: the browser then fires beforematch,
                    which expands the accordion. Browsers without until-found treat it as plain hidden.
                */}
                <div
                    ref={content}
                    id={id}
                    className="el-accordion-content"
                    data-collapse="css"
                    hidden={!expanded}
                >
                    {renderSlot(children, { expanded, toggle })}
                </div>
            </div>
        </AccordionContext>
    );
}
