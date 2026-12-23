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
        class="el-input el-text el-bg el-border el-ring"
        :data-size="size"
        :data-color="color"
        :data-variant="variant"
    >
        <slot />
    </div>
</template>
