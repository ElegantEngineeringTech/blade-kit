<script setup lang="ts">
withDefaults(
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
    }>(),
    {
        tag: "button",
        size: "md",
        color: "white",
        variant: "solid",
        variantChecked: "solid",
        disabled: false,
        loading: false,
    },
);
</script>

<template>
    <component
        :is="tag"
        class="el-button el-color el-size el-text el-bg el-ring el-border el-shadow"
        :data-size="size"
        :data-color="color"
        :data-variant="variant"
        :data-color-checked="colorChecked"
        :data-variant-checked="colorChecked ? variantChecked : undefined"
        :disabled="disabled || null"
        :type="type ?? (tag === 'button' ? 'button' : null)"
        :download="download || null"
        :data-loading="loading || null"
        :aria-busy="loading || null"
    >
        <slot />
    </component>
</template>
