<script setup lang="ts">
withDefaults(
    defineProps<{
        size?: string;
        color?: string;
        variant?: string;
    }>(),
    {
        size: "md",
        color: "white",
        variant: "solid",
    },
);
</script>

<template>
    <div
        class="el-select el-color el-size el-text el-bg el-ring el-border el-shadow"
        :data-size="size"
        :data-color="color"
        :data-variant="variant"
    >
        <slot />
    </div>
</template>
