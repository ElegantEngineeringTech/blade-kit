<script setup lang="ts">
import { useRange } from "./range";

const range = useRange("RangeProgress");
</script>

<template>
    <div class="el-range-progress" :style="{ '--el-range-progress': range.progress.value }"></div>
</template>
