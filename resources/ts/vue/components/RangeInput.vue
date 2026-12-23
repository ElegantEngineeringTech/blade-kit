<script setup lang="ts">
import { computed, inject, onMounted, useTemplateRef, watch, watchEffect } from "vue";
import { rangeKey } from "./range";

const props = withDefaults(
    defineProps<{
        min?: number | string;
        max?: number | string;
        step?: number | string;
        disabled?: boolean;
        required?: boolean;
        color?: string;
    }>(),
    {
        min: 0,
        max: 100,
        step: 1,
        disabled: false,
        required: false,
        color: "black",
    },
);

const model = defineModel<number>();

const input = useTemplateRef("input");

// Inside a Range the container owns the value, so progress, ticks
// and tooltip can follow it. A v-model on the RangeInput itself is kept in sync.
const container = inject(rangeKey, null);

if (container) {
    watchEffect(() => {
        container.min.value = Number(props.min);
        container.max.value = Number(props.max);
        container.step.value = Number(props.step);
    });

    if (container.value.value === undefined) {
        container.value.value = model.value;
    }

    watch(model, (next) => {
        if (next !== undefined) container.value.value = next;
    });

    watch(container.value, (next) => {
        if (next !== model.value) model.value = next;
    });
}

const value = computed({
    get: () => (container ? container.value.value : model.value),
    set: (next) => {
        if (container) container.value.value = next;
        else model.value = next;
    },
});

onMounted(() => {
    // Without a value, the browser picks the midpoint: share it.
    if (value.value === undefined && input.value) {
        value.value = input.value.valueAsNumber;
    }
});

function onInput(event: Event) {
    value.value = (event.target as HTMLInputElement).valueAsNumber;
}
</script>

<template>
    <input
        ref="input"
        class="el-range-input el-color"
        type="range"
        :min="min"
        :max="max"
        :step="step"
        :value="value"
        :data-color="color"
        :disabled="disabled"
        :required="required"
        @input="onInput"
    />
</template>
