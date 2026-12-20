<script setup lang="ts">
import { ref } from "vue";
import { Select, Tooltip } from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const colors = [
    { color: "white", variant: "solid" },
    { color: "gray", variant: "solid" },
    { color: "gray", variant: "light" },
    { color: "black", variant: "solid" },
    { color: "sky", variant: "light" },
    { color: "emerald", variant: "light" },
    { color: "rose", variant: "light" },
    { color: "white", variant: "elevated" },
    { color: "gray", variant: "elevated" },
    { color: "black", variant: "elevated" },
];
const sizes = ["2xs", "xs", "sm", "base", "lg", "xl"];

const country = ref("France");
const countries = ["France", "Germany", "Italy", "Spain"];
</script>

<template>
    <DemoPage
        title="Select"
        description="A native select with a custom chevron. Keyboard, mobile pickers and forms work out of the box."
        :tags="['Select']"
    >
        <DemoSection
            title="Basic"
            description="Select supports v-model. Without one, default-value picks the selected option."
        >
            <DemoItem :label="`selected: ${country}`">
                <Select v-model="country" class="rounded-md ring-1 ring-inset" aria-label="Country">
                    <option v-for="option in countries" :key="option">{{ option }}</option>
                </Select>
            </DemoItem>
        </DemoSection>

        <DemoSection title="Colors" description="white by default.">
            <DemoItem
                v-for="item in colors"
                :key="`${item.color}-${item.variant}`"
                :label="item.variant !== 'solid' ? `${item.color} (${item.variant})` : item.color"
            >
                <Select
                    default-value="Option"
                    :color="item.color"
                    :variant="item.variant"
                    class="rounded-md ring-1 ring-inset"
                    :aria-label="`${item.color} ${item.variant} select`"
                >
                    <option>Option</option>
                    <option>Another option</option>
                </Select>
            </DemoItem>
        </DemoSection>

        <DemoSection title="Sizes">
            <DemoItem v-for="size in sizes" :key="size" :label="size">
                <Select
                    default-value="Option"
                    :size="size"
                    class="rounded-md ring-1 ring-inset"
                    :aria-label="`${size} select`"
                >
                    <option>Option</option>
                    <option>Another option</option>
                </Select>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Placeholder and groups"
            description="An empty default-value selects a disabled first option as a placeholder; optgroup works as usual."
        >
            <Select
                required
                class="w-56 rounded-md ring-1 ring-inset invalid:text-gray-400"
                default-value=""
                aria-label="Timezone"
            >
                <option value="" disabled>Choose a timezone</option>
                <optgroup label="Europe">
                    <option>Europe/Paris</option>
                    <option>Europe/London</option>
                    <option>Europe/Berlin</option>
                </optgroup>
                <optgroup label="America">
                    <option>America/New_York</option>
                    <option>America/Los_Angeles</option>
                </optgroup>
            </Select>
        </DemoSection>

        <DemoSection title="States">
            <DemoItem label="disabled">
                <Select
                    default-value="Disabled"
                    disabled
                    class="rounded-md ring-1 ring-inset disabled:opacity-50"
                    aria-label="Disabled select"
                >
                    <option>Disabled</option>
                </Select>
            </DemoItem>

            <DemoItem label="with Tooltip">
                <Tooltip>
                    <template #default="{ trigger }">
                        <Select
                            default-value="Newest first"
                            v-bind="trigger"
                            class="rounded-md ring-1 ring-inset"
                            aria-label="Sort"
                        >
                            <option>Newest first</option>
                            <option>Oldest first</option>
                        </Select>
                    </template>
                    <template #tooltip>Sort order of the list</template>
                </Tooltip>
            </DemoItem>
        </DemoSection>

        <DemoSection title="Shapes">
            <Select
                default-value="rounded-none"
                class="ring-1 ring-inset"
                aria-label="Square select"
            >
                <option>rounded-none</option>
            </Select>
            <Select
                default-value="rounded-lg"
                class="rounded-lg ring-1 ring-inset"
                aria-label="Rounded select"
            >
                <option>rounded-lg</option>
            </Select>
            <Select
                default-value="rounded-full"
                color="gray"
                class="rounded-full"
                aria-label="Pill select"
            >
                <option>rounded-full</option>
            </Select>
            <Select
                default-value="transparent"
                color="transparent"
                class="rounded-md font-semibold hover:bg-gray-100"
                aria-label="Inline select"
            >
                <option>transparent</option>
            </Select>
        </DemoSection>
    </DemoPage>
</template>
