<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
    error?: string | string[] | null;
}>();

const slots = defineSlots<{
    default?(props: { message: string | null }): any;
}>();

const message = computed(() => {
    if (Array.isArray(props.error)) return props.error[0] ?? null;
    return props.error || null;
});
</script>

<template>
    <p v-if="message || slots.default" class="text-sm font-semibold text-rose-500 [&_a]:underline">
        <slot :message="message">{{ message }}</slot>
    </p>
</template>
