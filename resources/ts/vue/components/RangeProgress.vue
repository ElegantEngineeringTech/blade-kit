<script setup lang="ts">
import { useRange } from "./range";

const range = useRange("RangeProgress");
</script>

<template>
    <div class="el-range-progress" :style="{ width: `${range.progress.value * 100}%` }"></div>
</template>
