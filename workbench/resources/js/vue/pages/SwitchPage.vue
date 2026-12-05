<script setup lang="ts">
import { ref } from "vue";
import { Switch } from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const colors = ["emerald", "sky", "rose", "purple", "amber", "yellow", "black", "gray"];
const sizes = ["text-xs", "text-sm", "text-base", "text-lg", "text-xl", "text-2xl"];
const shapes = [
    { class: "rounded", label: "rounded" },
    { class: "rounded-md", label: "rounded-md" },
    { class: "rounded-lg", label: "rounded-lg" },
    { class: "", label: "default" },
    { class: "rounded-full", label: "rounded-full" },
];

const wifi = ref(true);

const settings = ref([
    {
        label: "Two-factor authentication",
        help: "Require a code from your phone when signing in.",
        checked: true,
    },
    {
        label: "Login alerts",
        help: "Email me when there is a sign-in from a new device.",
        checked: true,
    },
    { label: "Marketing emails", help: "News, offers and product announcements.", checked: false },
]);

const billings = ["Monthly billing", "Yearly billing (−20%)"];
const billing = ref("Monthly billing");
</script>

<template>
    <DemoPage
        title="Switch"
        description='A checkbox with role="switch". Height is 1.2em, so it scales with font size and lines up with text.'
        :tags="['Switch']"
    >
        <DemoSection title="States">
            <DemoItem label="off">
                <Switch aria-label="Off" />
            </DemoItem>
            <DemoItem label="on">
                <Switch checked aria-label="On" />
            </DemoItem>
            <DemoItem label="disabled">
                <Switch disabled aria-label="Disabled" />
            </DemoItem>
            <DemoItem label="disabled + on">
                <Switch disabled checked aria-label="Disabled and on" />
            </DemoItem>
        </DemoSection>

        <DemoSection title="Colors" description="emerald by default.">
            <DemoItem v-for="color in colors" :key="color" :label="color">
                <Switch :color="color" checked :aria-label="color" />
            </DemoItem>
        </DemoSection>

        <DemoSection title="Sizes" description="Change the font size on the switch or its parent.">
            <DemoItem v-for="size in sizes" :key="size" :label="size">
                <Switch checked :class="size" :aria-label="size" />
            </DemoItem>
        </DemoSection>

        <DemoSection title="Shapes" description="The thumb radius follows the track radius.">
            <DemoItem v-for="shape in shapes" :key="shape.label" :label="shape.label">
                <Switch checked :class="['text-lg', shape.class]" :aria-label="shape.label" />
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="With label"
            description="checked is a prop: bind it and update your state on change."
        >
            <label class="flex items-center gap-3">
                <Switch
                    :checked="wifi"
                    @change="wifi = ($event.target as HTMLInputElement).checked"
                />
                Wi-Fi {{ wifi ? "on" : "off" }}
            </label>

            <label class="flex items-center gap-3">
                Label before
                <Switch color="sky" />
            </label>
        </DemoSection>

        <DemoSection
            title="Settings list"
            description="Label and help on the left, switch on the right."
        >
            <div class="flex w-full max-w-lg flex-col divide-y divide-gray-200">
                <div
                    v-for="(setting, i) in settings"
                    :key="setting.label"
                    class="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                    <div>
                        <label :for="`switch-setting-${i}`" class="font-semibold">
                            {{ setting.label }}
                        </label>
                        <p class="text-sm text-gray-500">{{ setting.help }}</p>
                    </div>
                    <Switch
                        :id="`switch-setting-${i}`"
                        :checked="setting.checked"
                        @change="setting.checked = ($event.target as HTMLInputElement).checked"
                    />
                </div>
            </div>
        </DemoSection>

        <DemoSection
            title="Exclusive switches"
            description='type="radio" drops role="switch" and makes switches with the same name mutually exclusive.'
        >
            <div class="flex flex-col gap-2">
                <label v-for="option in billings" :key="option" class="flex items-center gap-3">
                    <Switch
                        type="radio"
                        name="switch-billing"
                        color="purple"
                        :checked="billing === option"
                        @change="billing = option"
                    />
                    {{ option }}
                </label>
            </div>
        </DemoSection>
    </DemoPage>
</template>
