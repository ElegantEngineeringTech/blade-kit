<script setup lang="ts">
import { useRange } from "./range";

const range = useRange("RangeTooltip");
</script>

<template>
    <div class="el-range-tooltip" :style="{ '--el-range-progress': range.progress.value }">
        <div class="el-range-tooltip-position">
            <slot />
        </div>
    </div>
</template>
