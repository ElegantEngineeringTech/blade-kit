<script setup lang="ts">
import { ref } from "vue";
import { Button, ButtonContent, ButtonIcon, Tag, TagContent, TagIcon, Tooltip } from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoMatrix from "../demo/DemoMatrix.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const sizes = ["2xs", "xs", "sm", "md", "lg", "xl"];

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
        description="A compact label for statuses, categories and filters, composed like a button. Size 2xs by default."
        :tags="['Tag', 'TagIcon', 'TagContent']"
    >
        <DemoSection
            title="Colors"
            description="Every color in every variant. There is no light style for white, black, glass and transparent: they fall back to solid."
        >
            <DemoMatrix v-slot="{ color, column: variant }">
                <Tag :color="color" :variant="variant" class="rounded-md">
                    <TagIcon>
                        <iconify-icon icon="lucide:tag"></iconify-icon>
                    </TagIcon>
                    <TagContent>Tag</TagContent>
                </Tag>
            </DemoMatrix>
        </DemoSection>

        <DemoSection title="Sizes">
            <DemoItem v-for="size in sizes" :key="size" :label="size">
                <Tag :size="size" color="sky" variant="light" class="rounded-md">
                    <TagIcon>
                        <iconify-icon icon="lucide:tag"></iconify-icon>
                    </TagIcon>
                    <TagContent>Tag</TagContent>
                </Tag>
            </DemoItem>
        </DemoSection>

        <DemoSection title="Shapes">
            <Tag color="gray">
                <TagContent>rounded-none</TagContent>
            </Tag>
            <Tag color="gray" class="rounded">
                <TagContent>rounded</TagContent>
            </Tag>
            <Tag color="gray" class="rounded-md">
                <TagContent>rounded-md</TagContent>
            </Tag>
            <Tag color="gray" class="rounded-full">
                <TagContent>rounded-full</TagContent>
            </Tag>
            <Tag color="white" class="rounded-full ring-1 ring-inset">
                <TagContent>ring-1</TagContent>
            </Tag>
        </DemoSection>

        <DemoSection
            title="Composition"
            description="Compose TagIcon and TagContent in any order: the tag handles the spacing."
        >
            <DemoItem label="icon + content">
                <Tag color="emerald" variant="light" class="rounded-full">
                    <TagIcon>
                        <iconify-icon icon="lucide:circle-check"></iconify-icon>
                    </TagIcon>
                    <TagContent>Paid</TagContent>
                </Tag>
            </DemoItem>

            <DemoItem label="content + icon">
                <Tag color="white" class="rounded-full ring-1 ring-inset">
                    <TagContent>Sort</TagContent>
                    <TagIcon>
                        <iconify-icon icon="lucide:arrow-up-down"></iconify-icon>
                    </TagIcon>
                </Tag>
            </DemoItem>

            <DemoItem label="status dot">
                <Tag color="white" class="rounded-full ring-1 ring-inset">
                    <TagIcon>
                        <span class="flex size-full items-center justify-center">
                            <span class="size-2 rounded-full bg-emerald-500"></span>
                        </span>
                    </TagIcon>
                    <TagContent>Online</TagContent>
                </Tag>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Removable"
            description="A Button directly in the tag sits flush against the edge, ideal for a remove action."
        >
            <div class="flex flex-wrap gap-2">
                <Tag
                    v-for="tag in tags"
                    :key="tag"
                    color="white"
                    size="xs"
                    class="rounded-full ring-1 ring-inset"
                >
                    <TagContent>{{ tag }}</TagContent>
                    <Button
                        color="transparent"
                        size="xs"
                        class="rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-900"
                        :aria-label="`Remove ${tag}`"
                        @click="remove(tag)"
                    >
                        <ButtonIcon>
                            <iconify-icon icon="lucide:x"></iconify-icon>
                        </ButtonIcon>
                    </Button>
                </Tag>
                <Button
                    v-if="!tags.length"
                    size="xs"
                    color="white"
                    class="rounded-full ring-1 ring-inset"
                    @click="tags = [...initialTags]"
                >
                    <ButtonContent>Reset</ButtonContent>
                </Button>
            </div>
        </DemoSection>

        <DemoSection
            title="Truncate"
            description="Add truncate to the content to cut a long label with an ellipsis. The tag shrinks to fit its parent."
        >
            <div class="flex w-48 gap-2 rounded-md border border-dashed border-gray-300 p-2">
                <Tag color="purple" variant="light" class="rounded-md">
                    <TagIcon>
                        <iconify-icon icon="lucide:file"></iconify-icon>
                    </TagIcon>
                    <TagContent class="truncate">quarterly-report-final-v3.pdf</TagContent>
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
                color="sky"
                variant="light"
                class="rounded-md hover:underline"
            >
                <TagContent>#laravel</TagContent>
            </Tag>
            <Tooltip>
                <template #default="{ trigger }">
                    <Tag
                        v-bind="trigger"
                        tabindex="0"
                        color="amber"
                        variant="light"
                        class="rounded-md"
                    >
                        <TagIcon>
                            <iconify-icon icon="lucide:clock"></iconify-icon>
                        </TagIcon>
                        <TagContent>Pending</TagContent>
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
                <TagContent>{{ filter }}</TagContent>
            </Tag>
            <p class="w-full font-mono text-xs text-gray-500">filters: {{ activeFilters }}</p>
        </DemoSection>
    </DemoPage>
</template>
