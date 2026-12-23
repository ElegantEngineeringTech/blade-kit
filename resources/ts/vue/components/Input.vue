<script setup lang="ts">
const props = withDefaults(
    defineProps<{
        size?: string;
        color?: string;
        variant?: string;
        defaultValue?: string | number;
    }>(),
    {
        size: "md",
        color: "white",
        variant: "solid",
    },
);

const model = defineModel<string | number>();

if (model.value === undefined) {
    model.value = props.defaultValue;
}
</script>

<template>
    <input
        v-model="model"
        class="el-input el-color el-size el-text el-bg el-ring el-border el-shadow"
        :data-color="color"
        :data-variant="variant"
        :data-size="size"
    />
</template>
