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
    <div>
        <slot name="button" :expanded="expanded" :toggle="toggle" :trigger="trigger">
            <AccordionButton v-if="button" class="w-full font-semibold">
                {{ button }}
                <template #icon-right>
                    <svg
                        class="size-[1em] transition-transform"
                        :class="{ 'rotate-180': expanded }"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        aria-hidden="true"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="m19.5 8.25-7.5 7.5-7.5-7.5"
                        />
                    </svg>
                </template>
            </AccordionButton>
        </slot>

        <!--
            Pure CSS collapse: interpolate-size lets height transition to and from auto
            (browsers without it open and close instantly). visibility keeps collapsed
            content out of the tab order and accessibility tree, and as a transitioned
            property it stays visible until the collapse ends. flow-root contains child
            margins so they are part of the animated height.
        -->
        <div
            :id="id"
            class="flow-root overflow-clip transition-[height,visibility] duration-250 ease-in-out [interpolate-size:allow-keywords] motion-reduce:transition-none"
            :class="{ 'invisible h-0': !expanded }"
        >
            <slot :expanded="expanded" :toggle="toggle" />
        </div>
    </div>
</template>
