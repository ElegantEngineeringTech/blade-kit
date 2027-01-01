import type { AsyncComponentLoader } from "vue";

export type DemoComponent = {
    slug: string;
    name: string;
    page: AsyncComponentLoader;
};

/**
 * Every Vue component showcased in the demo.
 * Each entry gets a square on the index grid and a dedicated page at /vue/{slug}.
 */
export const components: DemoComponent[] = [
    { slug: "button", name: "Button", page: () => import("./pages/ButtonPage.vue") },
    { slug: "popover", name: "Popover", page: () => import("./pages/PopoverPage.vue") },
    { slug: "tooltip", name: "Tooltip", page: () => import("./pages/TooltipPage.vue") },
    { slug: "accordion", name: "Accordion", page: () => import("./pages/AccordionPage.vue") },
    { slug: "input", name: "Input", page: () => import("./pages/InputPage.vue") },
    { slug: "textarea", name: "Textarea", page: () => import("./pages/TextareaPage.vue") },
    { slug: "select", name: "Select", page: () => import("./pages/SelectPage.vue") },
    { slug: "checkbox", name: "Checkbox", page: () => import("./pages/CheckboxPage.vue") },
    { slug: "radio", name: "Radio", page: () => import("./pages/RadioPage.vue") },
    { slug: "switch", name: "Switch", page: () => import("./pages/SwitchPage.vue") },
    { slug: "range", name: "Range", page: () => import("./pages/RangePage.vue") },
    { slug: "input-card", name: "Input card", page: () => import("./pages/InputCardPage.vue") },
    { slug: "choice", name: "Choice", page: () => import("./pages/ChoicePage.vue") },
    { slug: "field", name: "Field", page: () => import("./pages/FieldPage.vue") },
    { slug: "alert", name: "Alert", page: () => import("./pages/AlertPage.vue") },
    { slug: "badge", name: "Badge", page: () => import("./pages/BadgePage.vue") },
    { slug: "tag", name: "Tag", page: () => import("./pages/TagPage.vue") },
    { slug: "sizes", name: "Sizes", page: () => import("./pages/SizesPage.vue") },
    { slug: "colors", name: "Colors", page: () => import("./pages/ColorsPage.vue") },
];

export function url(slug?: string): string {
    return slug ? `/vue/${slug}` : "/vue";
}

export function currentSlug(): string {
    return window.location.pathname.replace(/^\/vue\/?/, "").replace(/\/$/, "");
}
