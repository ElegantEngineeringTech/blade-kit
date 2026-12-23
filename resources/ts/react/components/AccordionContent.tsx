import { useLayoutEffect, useRef, type ComponentProps } from "react";
import { useAccordion } from "./accordion-context";

/**
 * The props go on the inner element: padding on the one that collapses would stay
 * visible while closed.
 */
export default function AccordionContent(props: ComponentProps<"div">) {
    const { expanded, setExpanded, id } = useAccordion("AccordionContent");
    const content = useRef<HTMLDivElement>(null);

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

    /*
        The collapse is pure CSS (see accordion.css), driven by the hidden attribute.

        hidden="until-found" hides collapsed content with content-visibility: hidden,
        which keeps it out of the tab order and accessibility tree but lets find in
        page (and links to an id inside) match it: the browser then fires beforematch,
        which expands the accordion. Browsers without until-found treat it as plain hidden.
    */
    return (
        <div
            ref={content}
            id={id}
            className="el-accordion-content"
            data-collapse="css"
            hidden={!expanded}
        >
            <div {...props} />
        </div>
    );
}
