<script setup lang="ts">
import Button from "./Button.vue";
import { useAccordion } from "./accordion";

const accordion = useAccordion("AccordionButton");

defineSlots<{
    default?(props: { expanded: boolean }): any;
}>();
</script>

<template>
    <Button
        color="transparent"
        class="el-accordion-button"
        :aria-expanded="accordion.expanded.value"
        :aria-controls="accordion.id"
        @click="accordion.toggle"
    >
        <slot :expanded="accordion.expanded.value" />
    </Button>
</template>
