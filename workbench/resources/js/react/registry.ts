import { lazy, type ComponentType, type LazyExoticComponent } from "react";

export type DemoComponent = {
    slug: string;
    name: string;
    page: LazyExoticComponent<ComponentType>;
};

/**
 * Every React component showcased in the demo.
 * Each entry gets a square on the index grid and a dedicated page at /react/{slug}.
 */
export const components: DemoComponent[] = [
    { slug: "button", name: "Button", page: lazy(() => import("./pages/ButtonPage")) },
    { slug: "popover", name: "Popover", page: lazy(() => import("./pages/PopoverPage")) },
    { slug: "tooltip", name: "Tooltip", page: lazy(() => import("./pages/TooltipPage")) },
    { slug: "accordion", name: "Accordion", page: lazy(() => import("./pages/AccordionPage")) },
    { slug: "input", name: "Input", page: lazy(() => import("./pages/InputPage")) },
    { slug: "textarea", name: "Textarea", page: lazy(() => import("./pages/TextareaPage")) },
    { slug: "select", name: "Select", page: lazy(() => import("./pages/SelectPage")) },
    { slug: "checkbox", name: "Checkbox", page: lazy(() => import("./pages/CheckboxPage")) },
    { slug: "radio", name: "Radio", page: lazy(() => import("./pages/RadioPage")) },
    { slug: "switch", name: "Switch", page: lazy(() => import("./pages/SwitchPage")) },
    { slug: "range", name: "Range", page: lazy(() => import("./pages/RangePage")) },
    { slug: "input-card", name: "Input card", page: lazy(() => import("./pages/InputCardPage")) },
    { slug: "choice", name: "Choice", page: lazy(() => import("./pages/ChoicePage")) },
    { slug: "field", name: "Field", page: lazy(() => import("./pages/FieldPage")) },
    { slug: "alert", name: "Alert", page: lazy(() => import("./pages/AlertPage")) },
    { slug: "badge", name: "Badge", page: lazy(() => import("./pages/BadgePage")) },
    { slug: "tag", name: "Tag", page: lazy(() => import("./pages/TagPage")) },
    { slug: "sizes", name: "Sizes", page: lazy(() => import("./pages/SizesPage")) },
    { slug: "colors", name: "Colors", page: lazy(() => import("./pages/ColorsPage")) },
];

export function url(slug?: string): string {
    return slug ? `/react/${slug}` : "/react";
}

export function currentSlug(): string {
    return window.location.pathname.replace(/^\/react\/?/, "").replace(/\/$/, "");
}
