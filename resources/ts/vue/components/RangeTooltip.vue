<script setup lang="ts">
import { useRange } from "./range";

const range = useRange("RangeTooltip");

defineSlots<{
    default?(props: { value: number | undefined }): any;
}>();
</script>

<template>
    <div class="el-range-tooltip">
        <slot :value="range.value.value">
            <span>{{ range.value.value }}</span>
        </slot>
    </div>
</template>
