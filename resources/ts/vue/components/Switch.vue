<script setup lang="ts">
const props = withDefaults(
    defineProps<{
        disabled?: boolean;
        required?: boolean;
        color?: string;
        type?: string;
        value?: unknown;
        defaultChecked?: boolean;
    }>(),
    {
        disabled: false,
        required: false,
        color: "emerald",
        type: "checkbox",
        value: () => "on",
    },
);

const model = defineModel<unknown>();

if (props.defaultChecked && model.value === undefined) {
    model.value = props.type === "radio" ? props.value : true;
}
</script>

<template>
    <input
        v-model="model"
        class="el-switch el-color"
        :data-color="color"
        :type="type"
        :role="type === 'checkbox' ? 'switch' : undefined"
        :value="value"
        :disabled="disabled"
        :required="required"
    />
</template>
