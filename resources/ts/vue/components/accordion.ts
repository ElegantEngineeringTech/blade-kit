import { inject, type InjectionKey, type Ref } from "vue";

export type AccordionContext = {
    expanded: Ref<boolean>;
    toggle: () => void;
    id: string;
};

export const accordionKey: InjectionKey<AccordionContext> = Symbol("accordion");

export function useAccordion(component: string): AccordionContext {
    const context = inject(accordionKey, null);

    if (!context) {
        throw new Error(`${component} must be used inside an Accordion.`);
    }

    return context;
}
