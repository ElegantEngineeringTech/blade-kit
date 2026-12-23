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
        size: "md",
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
        class="el-select el-color el-size el-text el-bg el-ring el-border el-shadow"
        :data-size="size"
        :data-color="color"
        :data-variant="variant"
        :disabled="disabled || undefined"
        :required="required || undefined"
    >
        <slot></slot>
    </select>
</template>
