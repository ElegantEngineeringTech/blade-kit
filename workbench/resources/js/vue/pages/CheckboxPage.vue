<script setup lang="ts">
import { computed, ref } from "vue";
import { Checkbox, FieldContent, FieldHelp, FieldInline, FieldLabel } from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const colors = [
    "text-black",
    "text-gray-500",
    "text-sky-500",
    "text-emerald-500",
    "text-rose-500",
    "text-purple-500",
    "text-yellow-500",
    "text-amber-500",
];
const sizes = ["text-xs", "text-sm", "text-base", "text-lg", "text-xl", "text-2xl"];

const notifications = [
    {
        title: "Comments",
        help: "Get notified when someone comments on one of your posts or replies to your comment.",
    },
    { title: "Mentions", help: "Get notified when someone mentions you." },
    { title: "Product updates", help: "A monthly email about new features and improvements." },
];
const enabled = ref<string[]>(["Comments", "Mentions"]);

const fruits = ["Apples", "Bananas", "Cherries"];
const selected = ref<string[]>(["Apples"]);
const all = computed({
    get: () => selected.value.length === fruits.length,
    set: (checked: boolean) => {
        selected.value = checked ? [...fruits] : [];
    },
});
const some = computed(() => selected.value.length > 0 && !all.value);

const terms = ref(false);
</script>

<template>
    <DemoPage
        title="Checkbox"
        description="A native checkbox sized in em, so it follows the surrounding font size and aligns with the first line of text. The checked color is the current text color."
        :tags="['Checkbox']"
    >
        <DemoSection title="States">
            <DemoItem label="unchecked">
                <Checkbox aria-label="Unchecked" />
            </DemoItem>
            <DemoItem label="checked">
                <Checkbox default-checked aria-label="Checked" />
            </DemoItem>
            <DemoItem label="indeterminate">
                <Checkbox :indeterminate="true" aria-label="Indeterminate" />
            </DemoItem>
            <DemoItem label="disabled">
                <Checkbox disabled class="disabled:opacity-50" aria-label="Disabled" />
            </DemoItem>
            <DemoItem label="disabled + checked">
                <Checkbox
                    disabled
                    default-checked
                    class="disabled:opacity-50"
                    aria-label="Disabled and checked"
                />
            </DemoItem>
        </DemoSection>

        <DemoSection title="Colors" description="Set a text color class on the checkbox.">
            <DemoItem v-for="color in colors" :key="color" :label="color">
                <Checkbox default-checked :class="color" :aria-label="color" />
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Sizes"
            description="Size follows font-size, set on the checkbox or a parent label."
        >
            <DemoItem v-for="size in sizes" :key="size" :label="size">
                <label :class="size" class="flex gap-2">
                    <Checkbox default-checked />
                    Label
                </label>
            </DemoItem>
        </DemoSection>

        <DemoSection title="Shapes">
            <DemoItem label="rounded-none">
                <Checkbox default-checked class="rounded-none" aria-label="Square" />
            </DemoItem>
            <DemoItem label="rounded (default)">
                <Checkbox default-checked aria-label="Rounded" />
            </DemoItem>
            <DemoItem label="rounded-full">
                <Checkbox default-checked class="rounded-full" aria-label="Round" />
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="With description"
            description="The box stays aligned with the first line of a multi-line label. v-model on an array collects the values of the checked boxes."
        >
            <fieldset class="flex max-w-md flex-col gap-4">
                <legend class="sr-only">Notifications</legend>
                <label v-for="item in notifications" :key="item.title" class="flex gap-3">
                    <Checkbox v-model="enabled" name="notifications[]" :value="item.title" />
                    <span>
                        <span class="block font-semibold">{{ item.title }}</span>
                        <span class="block text-sm text-gray-500">{{ item.help }}</span>
                    </span>
                </label>
            </fieldset>
            <p class="w-full font-mono text-xs text-gray-500">enabled: {{ enabled }}</p>
        </DemoSection>

        <DemoSection
            title="Select all"
            description="Drive a whole list from one box: v-model on a writable computed, with indeterminate for a partial selection."
        >
            <div class="flex flex-col gap-2">
                <label class="flex gap-2 font-semibold">
                    <Checkbox v-model="all" :indeterminate="some" />
                    Select all
                </label>
                <label v-for="fruit in fruits" :key="fruit" class="ml-6 flex gap-2">
                    <Checkbox v-model="selected" :value="fruit" />
                    {{ fruit }}
                </label>
            </div>
        </DemoSection>

        <DemoSection
            title="Inline field"
            description="Pair with FieldInline for a label, help text and error in one row."
        >
            <FieldInline class="w-full max-w-md">
                <FieldContent>
                    <FieldLabel for="checkbox-terms">Accept the terms</FieldLabel>
                    <FieldHelp>You can withdraw your consent at any time.</FieldHelp>
                </FieldContent>
                <Checkbox id="checkbox-terms" v-model="terms" class="text-lg" />
            </FieldInline>
        </DemoSection>
    </DemoPage>
</template>
