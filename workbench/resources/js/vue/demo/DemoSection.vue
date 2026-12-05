<script setup lang="ts">
import { computed } from "vue";

defineOptions({
    inheritAttrs: false,
});

const props = defineProps<{
    title: string;
    description?: string;
}>();

const id = computed(() =>
    props.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, ""),
);
</script>

<!-- A titled block on a component page. Attributes (e.g. class) go to the preview panel. -->
<template>
    <section :id="id" class="scroll-mt-6">
        <h2 class="font-semibold">
            <a :href="`#${id}`" class="hover:underline">{{ title }}</a>
        </h2>

        <p v-if="description" class="mt-1 text-sm text-gray-600">{{ description }}</p>

        <div
            v-bind="$attrs"
            class="mt-3 flex flex-wrap items-end gap-3 rounded-xl border border-gray-200 bg-white p-6"
        >
            <slot />
        </div>
    </section>
</template>
