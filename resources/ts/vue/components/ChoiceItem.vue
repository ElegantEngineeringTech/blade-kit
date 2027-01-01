<script setup lang="ts">
withDefaults(
    defineProps<{
        tag?: string;
        color?: string;
    }>(),
    {
        tag: "div",
    },
);
</script>

<template>
    <component :is="tag" :class="['el-choice-item', { 'el-color': color }]" :data-color="color">
        <slot />
    </component>
</template>
