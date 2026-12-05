<script setup lang="ts">
import { ref } from "vue";
import { Button, Tag, Tooltip } from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const solid = ["black", "white", "gray", "sky", "emerald", "rose", "purple", "yellow", "amber"];
const light = [
    "gray-light",
    "sky-light",
    "emerald-light",
    "rose-light",
    "purple-light",
    "yellow-light",
    "amber-light",
];
const sizes = ["2xs", "xs", "sm", "base", "lg", "xl"];

const initialTags = ["design", "laravel", "vue", "tailwind"];
const tags = ref([...initialTags]);

function remove(tag: string) {
    tags.value = tags.value.filter((item) => item !== tag);
}

const filters = ["Remote", "Full-time", "Part-time", "Internship"];
const activeFilters = ref<string[]>(["Remote"]);

function toggleFilter(filter: string, checked: boolean) {
    activeFilters.value = checked
        ? [...activeFilters.value, filter]
        : activeFilters.value.filter((item) => item !== filter);
}
</script>

<template>
    <DemoPage
        title="Tag"
        description="A compact label for statuses, categories and filters, with optional icons and a trailing button. Size 2xs by default."
        :tags="['Tag', 'TagIcon']"
    >
        <DemoSection title="Solid colors">
            <Tag
                v-for="color in solid"
                :key="color"
                :color="color"
                class="rounded-md ring-1 ring-inset"
            >
                {{ color }}
            </Tag>
        </DemoSection>

        <DemoSection title="Light colors">
            <Tag v-for="color in light" :key="color" :color="color" class="rounded-md">
                {{ color }}
            </Tag>
        </DemoSection>

        <DemoSection title="Sizes">
            <DemoItem v-for="size in sizes" :key="size" :label="size">
                <Tag :size="size" color="sky-light" class="rounded-md">
                    <template #icon>
                        <iconify-icon icon="heroicons:tag"></iconify-icon>
                    </template>
                    Tag
                </Tag>
            </DemoItem>
        </DemoSection>

        <DemoSection title="Shapes">
            <Tag color="gray">rounded-none</Tag>
            <Tag color="gray" class="rounded">rounded</Tag>
            <Tag color="gray" class="rounded-md">rounded-md</Tag>
            <Tag color="gray" class="rounded-full">rounded-full</Tag>
            <Tag color="white" class="rounded-full ring-1 ring-inset">ring-1</Tag>
        </DemoSection>

        <DemoSection
            title="Icons"
            description='icon and icon-right slots. :offset="false" removes the negative margin around icons.'
        >
            <DemoItem label="#icon">
                <Tag color="emerald-light" class="rounded-full">
                    <template #icon>
                        <iconify-icon icon="heroicons:check-circle"></iconify-icon>
                    </template>
                    Paid
                </Tag>
            </DemoItem>

            <DemoItem label="#icon-right">
                <Tag color="white" class="rounded-full ring-1 ring-inset">
                    Sort
                    <template #icon-right>
                        <iconify-icon icon="heroicons:arrows-up-down"></iconify-icon>
                    </template>
                </Tag>
            </DemoItem>

            <DemoItem label="status dot">
                <Tag color="white" class="rounded-full ring-1 ring-inset">
                    <template #icon>
                        <span class="flex size-full items-center justify-center">
                            <span class="size-2 rounded-full bg-emerald-500"></span>
                        </span>
                    </template>
                    Online
                </Tag>
            </DemoItem>

            <DemoItem label=':offset="false"'>
                <Tag color="emerald-light" :offset="false" class="rounded-full">
                    <template #icon>
                        <iconify-icon icon="heroicons:check-circle"></iconify-icon>
                    </template>
                    Paid
                </Tag>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Removable"
            description="The button slot sits flush against the edge, ideal for a remove action."
        >
            <div class="flex flex-wrap gap-2">
                <Tag
                    v-for="tag in tags"
                    :key="tag"
                    color="white"
                    size="xs"
                    class="rounded-full ring-1 ring-inset"
                >
                    {{ tag }}
                    <template #button>
                        <Button
                            color="transparent"
                            size="xs"
                            class="rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-900"
                            :aria-label="`Remove ${tag}`"
                            @click="remove(tag)"
                        >
                            <template #icon>
                                <iconify-icon icon="heroicons:x-mark"></iconify-icon>
                            </template>
                        </Button>
                    </template>
                </Tag>
                <Button
                    v-if="!tags.length"
                    size="xs"
                    color="white"
                    class="rounded-full ring-1 ring-inset"
                    @click="tags = [...initialTags]"
                >
                    Reset
                </Button>
            </div>
        </DemoSection>

        <DemoSection
            title="Truncate"
            description="truncate lets a long label shrink with an ellipsis inside a constrained width."
        >
            <div class="flex w-48 gap-2 rounded-md border border-dashed border-gray-300 p-2">
                <Tag color="purple-light" truncate class="min-w-0 rounded-md">
                    <template #icon>
                        <iconify-icon icon="heroicons:document"></iconify-icon>
                    </template>
                    quarterly-report-final-v3.pdf
                </Tag>
            </div>
        </DemoSection>

        <DemoSection
            title="Links and tooltip"
            description="tag renders any element; wrap it in a Tooltip for a hover label."
        >
            <Tag
                tag="a"
                href="#links-and-tooltip"
                color="sky-light"
                class="rounded-md hover:underline"
            >
                #laravel
            </Tag>
            <Tooltip>
                <template #default="{ trigger }">
                    <Tag v-bind="trigger" tabindex="0" color="amber-light" class="rounded-md">
                        <template #icon>
                            <iconify-icon icon="heroicons:clock"></iconify-icon>
                        </template>
                        Pending
                    </Tag>
                </template>
                <template #tooltip>Waiting for review since 2 days</template>
            </Tooltip>
        </DemoSection>

        <DemoSection
            title="Filter chips"
            description="Tags with a checkbox inside make toggleable filters."
        >
            <Tag
                v-for="filter in filters"
                :key="filter"
                tag="label"
                color="white"
                size="sm"
                class="cursor-pointer rounded-full ring-1 ring-inset has-checked:bg-black has-checked:text-white has-checked:ring-black"
            >
                <input
                    type="checkbox"
                    class="sr-only"
                    name="tag-filters[]"
                    :value="filter"
                    :checked="activeFilters.includes(filter)"
                    @change="toggleFilter(filter, ($event.target as HTMLInputElement).checked)"
                />
                {{ filter }}
            </Tag>
            <p class="w-full font-mono text-xs text-gray-500">filters: {{ activeFilters }}</p>
        </DemoSection>
    </DemoPage>
</template>
