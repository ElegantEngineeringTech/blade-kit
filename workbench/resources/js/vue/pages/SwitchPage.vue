<script setup lang="ts">
import { ref } from "vue";
import { FieldContent, FieldHelp, FieldInline, FieldLabel, Switch } from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoMatrix from "../demo/DemoMatrix.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const colors = ["white", "black", "gray", "sky", "emerald", "rose", "purple", "yellow", "amber"];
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
                <Switch default-checked aria-label="On" />
            </DemoItem>
            <DemoItem label="disabled">
                <Switch disabled aria-label="Disabled" />
            </DemoItem>
            <DemoItem label="disabled + on">
                <Switch disabled default-checked aria-label="Disabled and on" />
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Colors"
            description="emerald by default. The color only shows when the switch is on."
        >
            <DemoMatrix v-slot="{ color, column: state }" :colors="colors" :columns="['off', 'on']">
                <Switch :color="color" :default-checked="state === 'on'" :aria-label="color" />
            </DemoMatrix>
        </DemoSection>

        <DemoSection title="Sizes" description="Change the font size on the switch or its parent.">
            <DemoItem v-for="size in sizes" :key="size" :label="size">
                <Switch default-checked :class="size" :aria-label="size" />
            </DemoItem>
        </DemoSection>

        <DemoSection title="Shapes" description="The thumb radius follows the track radius.">
            <DemoItem v-for="shape in shapes" :key="shape.label" :label="shape.label">
                <Switch
                    default-checked
                    :class="['text-lg', shape.class]"
                    :aria-label="shape.label"
                />
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="With label"
            description="Switch supports v-model. Without one, default-checked sets the initial state."
        >
            <label class="flex items-center gap-3">
                <Switch v-model="wifi" />
                Wi-Fi {{ wifi ? "on" : "off" }}
            </label>

            <label class="flex items-center gap-3">
                Label before
                <Switch color="sky" />
            </label>
        </DemoSection>

        <DemoSection
            title="Settings list"
            description="FieldInline puts the label and help on the left and the switch on the right."
        >
            <div class="flex w-full max-w-lg flex-col divide-y divide-gray-200">
                <FieldInline
                    v-for="(setting, i) in settings"
                    :key="setting.label"
                    class="py-3 first:pt-0 last:pb-0"
                >
                    <FieldContent>
                        <FieldLabel :for="`switch-setting-${i}`">{{ setting.label }}</FieldLabel>
                        <FieldHelp>{{ setting.help }}</FieldHelp>
                    </FieldContent>
                    <Switch :id="`switch-setting-${i}`" v-model="setting.checked" />
                </FieldInline>
            </div>
        </DemoSection>

        <DemoSection
            title="Exclusive switches"
            description='type="radio" drops role="switch" and makes switches with the same name mutually exclusive.'
        >
            <div class="flex flex-col gap-2">
                <label v-for="option in billings" :key="option" class="flex items-center gap-3">
                    <Switch
                        v-model="billing"
                        type="radio"
                        name="switch-billing"
                        color="purple"
                        :value="option"
                    />
                    {{ option }}
                </label>
            </div>
        </DemoSection>
    </DemoPage>
</template>
