<script setup lang="ts">
defineOptions({
    inheritAttrs: false,
});

defineProps<{
    title: string;
    href: string;
}>();
</script>

<!-- A square on the index grid: title + link to the component page, then a centered example. -->
<template>
    <div class="flex aspect-square flex-col border-b border-r border-gray-200">
        <a :href="href" class="group flex items-center justify-between p-3">
            <h2 class="font-semibold">{{ title }}</h2>
            <span
                class="flex items-center gap-1 text-sm text-gray-400 transition-colors group-hover:text-gray-900"
            >
                View all
                <iconify-icon
                    icon="heroicons:arrow-right"
                    class="transition-transform group-hover:translate-x-0.5"
                ></iconify-icon>
            </span>
        </a>

        <div
            v-bind="$attrs"
            class="flex min-h-0 grow flex-col items-center justify-center gap-3 p-6"
        >
            <slot />
        </div>
    </div>
</template>
