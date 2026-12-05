<script setup lang="ts">
const props = withDefaults(
    defineProps<{
        type?: string;
        value?: unknown;
        defaultChecked?: boolean;
    }>(),
    {
        type: "radio",
        value: () => "on",
    },
);

const model = defineModel<unknown>();

if (props.defaultChecked && model.value === undefined) {
    model.value = props.value;
}
</script>

<template>
    <input v-model="model" class="el-radio" :type="type" :value="value" />
</template>
