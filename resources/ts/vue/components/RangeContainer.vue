<script setup lang="ts">
import { computed, provide, ref } from "vue";
import { rangeKey } from "./range";

withDefaults(
    defineProps<{
        color?: string;
    }>(),
    {
        color: "black",
    },
);

const value = defineModel<number>();

// Set by the Range inside the container.
const min = ref(0);
const max = ref(100);
const step = ref(1);

const progress = computed(() => {
    const span = max.value - min.value;
    if (value.value === undefined || span <= 0) return 0;
    return Math.min(Math.max((value.value - min.value) / span, 0), 1);
});

const ticks = computed(() => {
    if (!(step.value > 0)) return [];
    const count = Math.floor((max.value - min.value) / step.value) + 1;
    return Array.from(
        { length: Math.max(count, 0) },
        // Rounded to hide floating point noise with decimal steps.
        (_, i) => Math.round((min.value + i * step.value) * 1e9) / 1e9,
    );
});

provide(rangeKey, { value, min, max, step, progress, ticks });

defineSlots<{
    default?(props: { value: number | undefined; progress: number }): any;
}>();
</script>

<template>
    <div class="el-range-container" :data-color="color">
        <slot :value="value" :progress="progress" />
    </div>
</template>
