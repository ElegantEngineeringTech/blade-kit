<script setup lang="ts">
withDefaults(
    defineProps<{
        tag?: string;
        size?: string;
        color?: string;
        variant?: string;
    }>(),
    {
        tag: "span",
        size: "2xs",
        variant: "solid",
    },
);
</script>

<template>
    <component
        :is="tag"
        class="el-tag el-color el-size el-text el-bg el-ring el-border el-shadow"
        :data-size="size"
        :data-color="color"
        :data-variant="variant"
    >
        <slot />
    </component>
</template>
