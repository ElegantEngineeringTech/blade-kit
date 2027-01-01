<script setup lang="ts">
withDefaults(
    defineProps<{
        tag?: string;
        size?: string;
        color?: string;
    }>(),
    {
        tag: "div",
        size: "md",
        color: "black",
    },
);
</script>

<template>
    <component :is="tag" class="el-choice el-color el-size" :data-size="size" :data-color="color">
        <slot />
    </component>
</template>
