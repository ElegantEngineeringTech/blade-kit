<script setup lang="ts">
import Button from "./Button.vue";
import { useAccordion } from "./accordion";

const accordion = useAccordion("AccordionButton");

const slots = defineSlots<{
    default?(props: { expanded: boolean }): any;
    before?(props: { expanded: boolean }): any;
    icon?(props: { expanded: boolean }): any;
    "icon-right"?(props: { expanded: boolean }): any;
    loader?(props: { expanded: boolean }): any;
    after?(props: { expanded: boolean }): any;
}>();
</script>

<template>
    <!-- The label grows, so in a full-width trigger icon-right sits at the far end. -->
    <Button
        class="[&>.el-button-content]:grow"
        :aria-expanded="accordion.expanded.value"
        :aria-controls="accordion.id"
        @click="accordion.toggle"
    >
        <template v-if="slots.before" #before>
            <slot name="before" :expanded="accordion.expanded.value" />
        </template>
        <template v-if="slots.icon" #icon>
            <slot name="icon" :expanded="accordion.expanded.value" />
        </template>
        <template v-if="slots.default" #default>
            <slot :expanded="accordion.expanded.value" />
        </template>
        <template v-if="slots['icon-right']" #icon-right>
            <slot name="icon-right" :expanded="accordion.expanded.value" />
        </template>
        <template v-if="slots.loader" #loader>
            <slot name="loader" :expanded="accordion.expanded.value" />
        </template>
        <template v-if="slots.after" #after>
            <slot name="after" :expanded="accordion.expanded.value" />
        </template>
    </Button>
</template>
