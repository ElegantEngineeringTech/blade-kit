<script setup lang="ts">
import { computed, provide, useId } from "vue";
import { accordionKey } from "./accordion";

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
    default?(props: {
        expanded: boolean;
        toggle: () => void;
        trigger: { onClick: () => void; "aria-expanded": boolean; "aria-controls": string };
    }): any;
}>();
</script>

<template>
    <div class="el-accordion">
        <slot :expanded="expanded" :toggle="toggle" :trigger="trigger" />
    </div>
</template>
