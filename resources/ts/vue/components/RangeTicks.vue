<script setup lang="ts">
import { useRange } from "./range";

const range = useRange("RangeTicks");

defineSlots<{
    default?(props: { ticks: number[] }): any;
}>();
</script>

<template>
    <div class="el-range-ticks">
        <slot :ticks="range.ticks.value">
            <div v-for="tick in range.ticks.value" :key="tick" :data-value="tick"></div>
        </slot>
    </div>
</template>
