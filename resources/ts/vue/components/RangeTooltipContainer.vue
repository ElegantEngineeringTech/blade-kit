<script setup lang="ts">
import { useRange } from "./range";

const range = useRange("RangeTooltipContainer");
</script>

<template>
    <div
        class="el-range-tooltip-container"
        :style="{ '--el-range-progress': range.progress.value }"
    >
        <div class="el-range-tooltip-position">
            <slot />
        </div>
    </div>
</template>
