import { createContext, useContext } from "react";

export type AccordionContextValue = {
    expanded: boolean;
    setExpanded: (expanded: boolean) => void;
    toggle: () => void;
    id: string;
};

export const AccordionContext = createContext<AccordionContextValue | null>(null);

export function useAccordion(component: string): AccordionContextValue {
    const context = useContext(AccordionContext);

    if (!context) {
        throw new Error(`${component} must be used inside an Accordion.`);
    }

    return context;
}
