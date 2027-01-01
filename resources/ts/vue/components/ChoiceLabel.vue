<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
    tag?: string;
    for?: string;
}>();

const element = computed(() => props.tag ?? (props.for ? "label" : "span"));
</script>

<template>
    <component :is="element" class="el-choice-label" :for="props.for">
        <slot />
    </component>
</template>
