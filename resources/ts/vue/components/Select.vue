<script setup lang="ts">
const props = withDefaults(
    defineProps<{
        disabled?: boolean;
        required?: boolean;
        size?: string;
        color?: string;
        variant?: string;
        defaultValue?: unknown;
    }>(),
    {
        size: "base",
        color: "white",
        variant: "solid",
    },
);

const model = defineModel<unknown>();

if (model.value === undefined) {
    model.value = props.defaultValue;
}
</script>

<template>
    <select
        v-model="model"
        class="el-select el-text el-bg el-outline el-ring"
        :data-size="size"
        :data-color="color"
        :data-variant="variant"
        :disabled="disabled || undefined"
        :required="required || undefined"
    >
        <slot></slot>
    </select>
</template>
