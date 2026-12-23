<script setup lang="ts">
import { ref } from "vue";
import { Select, SelectGroup, SelectIcon, Tooltip } from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoMatrix from "../demo/DemoMatrix.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const sizes = ["2xs", "xs", "sm", "md", "lg", "xl"];

const country = ref("France");
const countries = ["France", "Germany", "Italy", "Spain"];
</script>

<template>
    <DemoPage
        title="Select"
        description="A native select with a custom chevron. Keyboard, mobile pickers and forms work out of the box."
        :tags="['Select', 'SelectGroup', 'SelectIcon']"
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

        <DemoSection
            title="Colors"
            description="white by default. There is no light style for white, black, glass and transparent: they fall back to solid."
        >
            <DemoMatrix v-slot="{ color, column: variant }">
                <Select
                    default-value="Option"
                    :color="color"
                    :variant="variant"
                    class="w-full min-w-40 rounded-md"
                    :aria-label="`${color} ${variant} select`"
                >
                    <option>Option</option>
                    <option>Another option</option>
                </Select>
            </DemoMatrix>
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
            title="Icon"
            description="Put SelectIcon and your own select in SelectGroup, with v-model on the select. Clicking the icon opens the select."
        >
            <DemoItem label="white">
                <SelectGroup class="rounded-md ring-1 ring-inset">
                    <SelectIcon>
                        <iconify-icon icon="lucide:globe"></iconify-icon>
                    </SelectIcon>
                    <select v-model="country" aria-label="Country with an icon">
                        <option v-for="option in countries" :key="option">{{ option }}</option>
                    </select>
                </SelectGroup>
            </DemoItem>

            <DemoItem label="elevated">
                <SelectGroup color="black" variant="elevated" class="rounded-md">
                    <SelectIcon>
                        <iconify-icon icon="lucide:arrow-up-down"></iconify-icon>
                    </SelectIcon>
                    <select aria-label="Sort with an icon">
                        <option>Newest first</option>
                        <option>Oldest first</option>
                    </select>
                </SelectGroup>
            </DemoItem>

            <DemoItem label="disabled">
                <SelectGroup class="rounded-md ring-1 ring-inset has-[select:disabled]:opacity-50">
                    <SelectIcon>
                        <iconify-icon icon="lucide:lock"></iconify-icon>
                    </SelectIcon>
                    <select disabled aria-label="Disabled select with an icon">
                        <option>Disabled</option>
                    </select>
                </SelectGroup>
            </DemoItem>
        </DemoSection>

        <DemoSection title="Icon sizes" description="Icons scale with the size prop.">
            <DemoItem v-for="size in sizes" :key="size" :label="size">
                <SelectGroup :size="size" class="rounded-md ring-1 ring-inset">
                    <SelectIcon>
                        <iconify-icon icon="lucide:globe"></iconify-icon>
                    </SelectIcon>
                    <select :aria-label="`${size} select with an icon`">
                        <option>Option</option>
                        <option>Another option</option>
                    </select>
                </SelectGroup>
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
