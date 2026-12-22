<script setup lang="ts">
withDefaults(
    defineProps<{
        colors?: string[];
        columns?: string[];
    }>(),
    {
        /** Every value of the shared color and variant props (see resources/css/components/shared.css). */
        colors: () => [
            "white",
            "black",
            "gray",
            "sky",
            "emerald",
            "rose",
            "purple",
            "yellow",
            "amber",
            "glass",
            "transparent",
        ],
        columns: () => ["solid", "light", "elevated"],
    },
);

defineSlots<{
    default(props: { color: string; column: string }): unknown;
}>();
</script>

<!-- A table with one row per color and one column per variant. The slot renders each combination. -->
<template>
    <div class="w-full overflow-x-auto">
        <table class="w-full border-separate border-spacing-0 text-left">
            <thead>
                <tr>
                    <th scope="col" class="sticky -left-px z-20 w-24 bg-white pr-3 pb-2">
                        <span class="sr-only">color</span>
                    </th>
                    <th
                        v-for="column in columns"
                        :key="column"
                        scope="col"
                        class="px-3 pb-2 text-sm font-semibold"
                    >
                        {{ column }}
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="color in colors" :key="color">
                    <!-- Stays visible when the table scrolls sideways -->
                    <th
                        scope="row"
                        class="sticky -left-px z-20 border-t border-gray-100 bg-white py-3 pr-3 font-mono text-xs font-normal text-gray-500"
                    >
                        {{ color }}
                    </th>
                    <td
                        v-for="column in columns"
                        :key="column"
                        class="border-t border-gray-100 px-3 py-3"
                    >
                        <!-- Colors that would vanish on the white panel get a backdrop -->
                        <div
                            class="flex items-center gap-3"
                            :class="{
                                '-mx-2 rounded-lg p-2': ['white', 'glass', 'transparent'].includes(
                                    color,
                                ),
                                'bg-gray-200/70': ['white', 'transparent'].includes(color),
                                'demo-mesh': color === 'glass',
                            }"
                        >
                            <slot :color="color" :column="column" />
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
