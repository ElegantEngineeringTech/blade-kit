<script setup lang="ts">
import { ref } from "vue";
import { Radio } from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const colors = [
    "text-black",
    "text-sky-500",
    "text-emerald-500",
    "text-rose-500",
    "text-purple-500",
    "text-amber-500",
];
const sizes = ["text-xs", "text-sm", "text-base", "text-lg", "text-xl", "text-2xl"];

const deliveries = [
    { label: "Standard", value: "standard" },
    { label: "Express", value: "express" },
    { label: "Pick up in store", value: "pickup" },
];
const delivery = ref("standard");

const themes = ["Light", "Dark", "System"];
const theme = ref("System");

const privacies = [
    { title: "Public", help: "Anyone can see this project." },
    { title: "Team", help: "Only members of your team can see it." },
    { title: "Private", help: "Only you can see it." },
];
const privacy = ref("Team");
</script>

<template>
    <DemoPage
        title="Radio"
        description="A native radio sized in em, so it scales with text and aligns with the first line of its label. The checked color is the current text color."
        :tags="['Radio']"
    >
        <DemoSection title="States">
            <DemoItem label="unchecked">
                <Radio name="radio-states-1" aria-label="Unchecked" />
            </DemoItem>
            <DemoItem label="checked">
                <Radio name="radio-states-2" checked aria-label="Checked" />
            </DemoItem>
            <DemoItem label="disabled">
                <Radio
                    name="radio-states-3"
                    disabled
                    class="disabled:opacity-50"
                    aria-label="Disabled"
                />
            </DemoItem>
            <DemoItem label="disabled + checked">
                <Radio
                    name="radio-states-4"
                    disabled
                    checked
                    class="disabled:opacity-50"
                    aria-label="Disabled and checked"
                />
            </DemoItem>
        </DemoSection>

        <DemoSection title="Colors" description="Set a text color class on the radio.">
            <DemoItem v-for="(color, i) in colors" :key="color" :label="color">
                <Radio :name="`radio-color-${i}`" checked :class="color" :aria-label="color" />
            </DemoItem>
        </DemoSection>

        <DemoSection title="Sizes" description="Size follows font-size.">
            <DemoItem v-for="(size, i) in sizes" :key="size" :label="size">
                <label :class="size" class="flex gap-2">
                    <Radio :name="`radio-size-${i}`" checked />
                    Label
                </label>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Group"
            description="Same name, one value. Radio renders a native input: bind checked and update your state on change."
        >
            <fieldset class="flex flex-col gap-2">
                <legend class="mb-2 text-sm font-semibold">Delivery</legend>
                <label v-for="option in deliveries" :key="option.value" class="flex gap-2">
                    <Radio
                        name="radio-delivery"
                        :value="option.value"
                        :checked="delivery === option.value"
                        @change="delivery = option.value"
                    />
                    {{ option.label }}
                </label>
            </fieldset>

            <fieldset class="flex flex-col gap-2">
                <legend class="mb-2 text-sm font-semibold">Theme</legend>
                <div class="flex gap-4">
                    <label v-for="option in themes" :key="option" class="flex gap-2">
                        <Radio
                            name="radio-theme"
                            :value="option"
                            :checked="theme === option"
                            @change="theme = option"
                        />
                        {{ option }}
                    </label>
                </div>
            </fieldset>

            <p class="w-full font-mono text-xs text-gray-500">
                delivery: {{ delivery }}, theme: {{ theme }}
            </p>
        </DemoSection>

        <DemoSection title="With description">
            <fieldset class="flex max-w-md flex-col gap-4">
                <legend class="sr-only">Privacy</legend>
                <label v-for="option in privacies" :key="option.title" class="flex gap-3">
                    <Radio
                        name="radio-privacy"
                        :value="option.title"
                        :checked="privacy === option.title"
                        @change="privacy = option.title"
                    />
                    <span>
                        <span class="block font-semibold">{{ option.title }}</span>
                        <span class="block text-sm text-gray-500">{{ option.help }}</span>
                    </span>
                </label>
            </fieldset>
        </DemoSection>
    </DemoPage>
</template>
