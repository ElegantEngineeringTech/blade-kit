<script setup lang="ts">
const props = withDefaults(
    defineProps<{
        type?: string;
        defaultChecked?: boolean;
    }>(),
    {
        type: "checkbox",
    },
);

const model = defineModel<unknown>();

if (props.defaultChecked && model.value === undefined) {
    model.value = true;
}
</script>

<template>
    <input v-model="model" class="el-checkbox" :type="type" />
</template>
