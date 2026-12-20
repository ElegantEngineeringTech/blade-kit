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
        class="el-alert el-spacing el-text el-bg el-ring el-outline el-border el-shadow"
        :data-color="color"
        :data-variant="variant"
        :data-size="size"
    >
        <span class="el-alert-icon -mx-1" v-if="$slots.icon">
            <slot name="icon"></slot>
        </span>

        <slot></slot>
    </div>
</template>
