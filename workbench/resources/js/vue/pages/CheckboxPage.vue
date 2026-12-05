<script setup lang="ts">
import { computed, ref } from "vue";
import { Checkbox } from "@/vue/index";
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

const notifications = [
    {
        title: "Comments",
        help: "Get notified when someone comments on one of your posts or replies to your comment.",
    },
    { title: "Mentions", help: "Get notified when someone mentions you." },
    { title: "Product updates", help: "A monthly email about new features and improvements." },
];
const enabled = ref<string[]>(["Comments", "Mentions"]);

function toggle(list: string[], value: string, checked: boolean): string[] {
    return checked ? [...list, value] : list.filter((item) => item !== value);
}

const fruits = ["Apples", "Bananas", "Cherries"];
const selected = ref<string[]>(["Apples"]);
const all = computed(() => selected.value.length === fruits.length);
const some = computed(() => selected.value.length > 0 && !all.value);

function toggleAll() {
    selected.value = all.value ? [] : [...fruits];
}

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
                <Checkbox checked aria-label="Checked" />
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
                    checked
                    class="disabled:opacity-50"
                    aria-label="Disabled and checked"
                />
            </DemoItem>
        </DemoSection>

        <DemoSection title="Colors" description="Set a text color class on the checkbox.">
            <DemoItem v-for="color in colors" :key="color" :label="color">
                <Checkbox checked :class="color" :aria-label="color" />
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Sizes"
            description="Size follows font-size, set on the checkbox or a parent label."
        >
            <DemoItem v-for="size in sizes" :key="size" :label="size">
                <label :class="size" class="flex gap-2">
                    <Checkbox checked />
                    Label
                </label>
            </DemoItem>
        </DemoSection>

        <DemoSection title="Shapes">
            <DemoItem label="rounded-none">
                <Checkbox checked class="rounded-none" aria-label="Square" />
            </DemoItem>
            <DemoItem label="rounded (default)">
                <Checkbox checked aria-label="Rounded" />
            </DemoItem>
            <DemoItem label="rounded-full">
                <Checkbox checked class="rounded-full" aria-label="Round" />
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="With description"
            description="The box stays aligned with the first line of a multi-line label. Checkbox renders a native input: bind checked and listen to change."
        >
            <fieldset class="flex max-w-md flex-col gap-4">
                <legend class="sr-only">Notifications</legend>
                <label v-for="item in notifications" :key="item.title" class="flex gap-3">
                    <Checkbox
                        name="notifications[]"
                        :value="item.title"
                        :checked="enabled.includes(item.title)"
                        @change="
                            enabled = toggle(
                                enabled,
                                item.title,
                                ($event.target as HTMLInputElement).checked,
                            )
                        "
                    />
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
            description="Drive a whole list from one box, with indeterminate for a partial selection."
        >
            <div class="flex flex-col gap-2">
                <label class="flex gap-2 font-semibold">
                    <Checkbox :checked="all" :indeterminate="some" @change="toggleAll" />
                    Select all
                </label>
                <label v-for="fruit in fruits" :key="fruit" class="ml-6 flex gap-2">
                    <Checkbox
                        :value="fruit"
                        :checked="selected.includes(fruit)"
                        @change="
                            selected = toggle(
                                selected,
                                fruit,
                                ($event.target as HTMLInputElement).checked,
                            )
                        "
                    />
                    {{ fruit }}
                </label>
            </div>
        </DemoSection>

        <DemoSection
            title="Inline field"
            description="Pair with a label and help text in one row; the box follows the label's font size."
        >
            <div class="flex w-full max-w-md items-start justify-between gap-4">
                <div>
                    <label for="checkbox-terms" class="font-semibold">Accept the terms</label>
                    <p class="text-sm text-gray-500">You can withdraw your consent at any time.</p>
                </div>
                <Checkbox
                    id="checkbox-terms"
                    class="text-lg"
                    :checked="terms"
                    @change="terms = ($event.target as HTMLInputElement).checked"
                />
            </div>
        </DemoSection>
    </DemoPage>
</template>
