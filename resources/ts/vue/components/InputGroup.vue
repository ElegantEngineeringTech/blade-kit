<script setup lang="ts">
import InputIcon from "./InputIcon.vue";

const props = withDefaults(
    defineProps<{
        size?: string;
        color?: string;
        variant?: string;
        defaultValue?: string | number;
    }>(),
    {
        size: "base",
        color: "white",
        variant: "solid",
    },
);

// Bound to the built-in input. An input passed in the default slot carries its own v-model.
const model = defineModel<string | number>();

if (model.value === undefined) {
    model.value = props.defaultValue;
}
</script>

<template>
    <div
        class="el-input el-text el-bg el-outline el-border el-ring"
        :data-size="size"
        :data-color="color"
        :data-variant="variant"
    >
        <slot name="start"></slot>

        <div class="relative flex min-w-0 grow">
            <InputIcon v-if="$slots.icon">
                <slot name="icon"></slot>
            </InputIcon>

            <slot>
                <input v-model="model" type="text" />
            </slot>

            <InputIcon v-if="$slots['icon-right']">
                <slot name="icon-right"></slot>
            </InputIcon>
        </div>

        <slot name="end"></slot>
    </div>
</template>
