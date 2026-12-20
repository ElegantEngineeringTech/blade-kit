<script setup lang="ts">
import { computed } from "vue";
import ButtonBadge from "./ButtonBadge.vue";
import ButtonIcon from "./ButtonIcon.vue";

const props = withDefaults(
    defineProps<{
        tag?: string;
        type?: string;
        size?: string;
        color?: string;
        variant?: string;
        colorChecked?: string;
        variantChecked?: string;
        disabled?: boolean;
        loading?: boolean;
        download?: boolean | string;
        offset?: boolean;
        badge?: number;
    }>(),
    {
        size: "base",
        variant: "solid",
        variantChecked: "solid",
        offset: true,
        disabled: false,
        loading: false,
    },
);

const slots = defineSlots<{
    default?(props: {}): any;
    before?(props: {}): any;
    input?(props: {}): any;
    icon?(props: {}): any;
    "icon-right"?(props: {}): any;
    loader?(props: {}): any;
    after?(props: {}): any;
}>();

const computedTag = computed(() => {
    if (props.tag) return props.tag;
    if (slots.input) return "label";
    return "button";
});

const computedType = computed(() => {
    if (props.type) return props.type;
    if (computedTag.value === "button") return "button";
    return null;
});
</script>

<template>
    <component
        :is="computedTag"
        class="el-button el-spacing el-text el-bg el-ring el-outline el-border el-shadow"
        :data-size="size"
        :data-color="color"
        :data-variant="variant"
        :data-color-checked="colorChecked"
        :data-variant-checked="colorChecked ? variantChecked : undefined"
        :disabled="disabled || null"
        :type="computedType"
        :download="download || null"
        :data-loading="loading || null"
        :aria-busy="loading || null"
    >
        <slot name="before" />
        <slot name="input" />

        <ButtonIcon v-if="slots.icon" :offset="offset" :badge="badge">
            <slot name="icon" />
        </ButtonIcon>

        <span
            v-if="slots.default"
            class="el-button-content"
            :class="{
                'ml-2': slots.icon && offset,
                'mr-2': slots['icon-right'] && offset,
            }"
        >
            <slot />
            <ButtonBadge v-if="!slots.icon && badge" :count="badge" />
        </span>

        <ButtonIcon v-if="slots['icon-right']" :offset="offset">
            <slot name="icon-right" />
        </ButtonIcon>

        <span class="el-loader">
            <span class="el-loader-spin" aria-hidden="true"></span>
            <slot name="loader" />
        </span>

        <slot name="after" />
    </component>
</template>
