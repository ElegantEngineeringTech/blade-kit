<script setup lang="ts">
import { computed, provide, useId } from "vue";
import AccordionButton from "./AccordionButton.vue";
import { accordionKey } from "./accordion";

defineProps<{
    button?: string;
}>();

const expanded = defineModel<boolean>("expanded", {
    default: false,
});

const id = useId();

function toggle() {
    expanded.value = !expanded.value;
}

const trigger = computed(() => ({
    onClick: toggle,
    "aria-expanded": expanded.value,
    "aria-controls": id,
}));

provide(accordionKey, { expanded, toggle, id });

defineSlots<{
    default?(props: { expanded: boolean; toggle: () => void }): any;
    button?(props: {
        expanded: boolean;
        toggle: () => void;
        trigger: { onClick: () => void; "aria-expanded": boolean; "aria-controls": string };
    }): any;
}>();
</script>

<template>
    <div class="el-accordion">
        <slot name="button" :expanded="expanded" :toggle="toggle" :trigger="trigger">
            <AccordionButton v-if="button" class="w-full font-semibold">
                {{ button }}
            </AccordionButton>
        </slot>

        <!--
            The collapse is pure CSS (see accordion.css), driven by the hidden attribute.

            hidden="until-found" hides collapsed content with content-visibility: hidden,
            which keeps it out of the tab order and accessibility tree but lets find in
            page (and links to an id inside) match it: the browser then fires beforematch,
            which expands the accordion. Browsers without until-found treat it as plain hidden.
        -->
        <div
            :id="id"
            class="el-accordion-content"
            data-collapse="css"
            :hidden="expanded ? false : 'until-found'"
            @beforematch="expanded = true"
        >
            <slot :expanded="expanded" :toggle="toggle" />
        </div>
    </div>
</template>
