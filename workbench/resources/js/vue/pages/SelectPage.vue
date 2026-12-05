<script setup lang="ts">
import { ref } from "vue";
import { Select, Tooltip } from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const colors = ["white", "gray", "gray-light", "black", "sky-light", "emerald-light", "rose-light"];
const sizes = ["2xs", "xs", "sm", "base", "lg", "xl"];

const country = ref("France");
const countries = ["France", "Germany", "Italy", "Spain"];

function onCountry(event: Event) {
    country.value = (event.target as HTMLSelectElement).value;
}
</script>

<template>
    <DemoPage
        title="Select"
        description="A native select with a custom chevron. Keyboard, mobile pickers and forms work out of the box."
        :tags="['Select']"
    >
        <DemoSection
            title="Basic"
            description="Select renders the native element: bind value and listen to change."
        >
            <DemoItem :label="`selected: ${country}`">
                <Select
                    class="rounded-md ring-1 ring-inset"
                    aria-label="Country"
                    :value="country"
                    @change="onCountry"
                >
                    <option v-for="option in countries" :key="option">{{ option }}</option>
                </Select>
            </DemoItem>
        </DemoSection>

        <DemoSection title="Colors" description="white by default.">
            <DemoItem v-for="color in colors" :key="color" :label="color">
                <Select
                    :color="color"
                    class="rounded-md ring-1 ring-inset"
                    :aria-label="`${color} select`"
                >
                    <option>Option</option>
                    <option>Another option</option>
                </Select>
            </DemoItem>
        </DemoSection>

        <DemoSection title="Sizes">
            <DemoItem v-for="size in sizes" :key="size" :label="size">
                <Select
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
            description="A disabled, selected first option acts as a placeholder; optgroup works as usual."
        >
            <Select
                required
                class="w-56 rounded-md ring-1 ring-inset invalid:text-gray-400"
                aria-label="Timezone"
            >
                <option value="" disabled selected>Choose a timezone</option>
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
            <Select class="ring-1 ring-inset" aria-label="Square select">
                <option>rounded-none</option>
            </Select>
            <Select class="rounded-lg ring-1 ring-inset" aria-label="Rounded select">
                <option>rounded-lg</option>
            </Select>
            <Select color="gray" class="rounded-full" aria-label="Pill select">
                <option>rounded-full</option>
            </Select>
            <Select
                color="transparent"
                class="rounded-md font-semibold hover:bg-gray-100"
                aria-label="Inline select"
            >
                <option>transparent</option>
            </Select>
        </DemoSection>
    </DemoPage>
</template>
