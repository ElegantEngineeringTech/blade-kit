<script setup lang="ts">
withDefaults(
    defineProps<{
        color?: string;
        variant?: string;
        size?: string;
    }>(),
    {
        color: "sky",
        variant: "light",
        size: "lg",
    },
);
</script>

<template>
    <div
        class="el-alert el-color el-size el-text el-bg el-ring el-border el-shadow"
        :data-color="color"
        :data-variant="variant"
        :data-size="size"
    >
        <slot />
    </div>
</template>
