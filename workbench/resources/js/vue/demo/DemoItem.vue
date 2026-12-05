<script setup lang="ts">
defineProps<{
    label: string;
}>();
</script>

<!-- One labelled variant inside a section preview. -->
<template>
    <div class="flex flex-col items-center gap-2">
        <slot />
        <span class="font-mono text-xs text-gray-500">{{ label }}</span>
    </div>
</template>
