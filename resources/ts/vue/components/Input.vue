<script setup lang="ts">
const props = withDefaults(
    defineProps<{
        size?: string;
        color?: string;
        defaultValue?: string | number;
    }>(),
    {
        size: "base",
        color: "white",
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
        class="el-input el-text el-bg el-ring el-outline el-border"
        :data-color="color"
        :data-size="size"
    />
</template>
