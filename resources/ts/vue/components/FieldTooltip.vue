<script setup lang="ts">
import Tooltip from "./Tooltip.vue";

defineProps<{
    tooltip?: string;
}>();

defineSlots<{
    default(props: { trigger: Record<string, unknown> }): any;
}>();
</script>

<template>
    <Tooltip v-if="tooltip">
        <template #default="{ trigger }">
            <slot :trigger="trigger" />
        </template>
        <template #tooltip>{{ tooltip }}</template>
    </Tooltip>
    <slot v-else :trigger="{}" />
</template>
