<script setup lang="ts">
import { ref, toValue, type MaybeRefOrGetter } from "vue";
import Button from "./Button.vue";
import Tooltip from "./Tooltip.vue";

defineOptions({
    inheritAttrs: false,
});

const props = defineProps<{
    copy?: MaybeRefOrGetter<string>;
}>();

const slots = defineSlots<{
    default?(props: { copied: boolean }): any;
    tooltip?(props: { copied: boolean }): any;
}>();

const copied = ref(false);

function onCopy() {
    const value = toValue(props.copy);

    if (value) {
        copied.value = true;

        setTimeout(() => {
            copied.value = false;
        }, 2_000);

        navigator.clipboard.writeText(value); // require https
    }
}
</script>

<template>
    <Tooltip>
        <template v-slot:default="{ trigger }">
            <Button
                v-bind="{ ...trigger, ...$attrs }"
                :data-copied="copied || null"
                v-on:click="onCopy"
            >
                <slot :copied="copied" />
            </Button>
        </template>
        <template v-slot:tooltip v-if="slots.tooltip">
            <slot :copied="copied" name="tooltip"></slot>
        </template>
    </Tooltip>
</template>
