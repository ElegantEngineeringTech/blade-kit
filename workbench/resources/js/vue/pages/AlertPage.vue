<script setup lang="ts">
import { ref } from "vue";
import { Alert, Button } from "@/vue/index";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const light = [
    {
        color: "sky",
        icon: "lucide:info",
        message: "A new version is available.",
    },
    {
        color: "emerald",
        icon: "lucide:circle-check",
        message: "Your changes have been saved.",
    },
    {
        color: "amber",
        icon: "lucide:triangle-alert",
        message: "Your trial ends in 3 days.",
    },
    {
        color: "rose",
        icon: "lucide:circle-x",
        message: "We could not process your payment.",
    },
    { color: "purple", icon: "lucide:sparkles", message: "Try the new AI assistant." },
    { color: "yellow", icon: "lucide:lightbulb", message: "Tip: press ⌘K to search." },
    { color: "gray", icon: "lucide:archive", message: "This project is archived." },
];
const solid = ["sky", "emerald", "amber", "rose", "purple", "black", "white", "gray"];
const sizes = ["2xs", "xs", "sm", "base", "lg", "xl"];
const styles = [
    { color: "emerald", variant: "light", class: "rounded-none", label: "rounded-none" },
    { color: "emerald", variant: "light", class: "rounded-full px-5", label: "rounded-full" },
    { color: "emerald", variant: "light", class: "rounded-md ring-1 ring-inset", label: "ring-1" },
    { color: "emerald", variant: "light", class: "border-l-4", label: "border-l-4" },
    {
        color: "white",
        variant: "solid",
        class: "rounded-md shadow-md ring-1 ring-inset",
        label: "white + shadow-md",
    },
    { color: "rose", variant: "light", class: "rounded-md shadow-lg", label: "colored shadow-lg" },
];

const open = ref(true);
</script>

<template>
    <DemoPage
        title="Alert"
        description="A message banner with an optional icon. sky (light variant) and size lg by default."
        :tags="['Alert']"
    >
        <DemoSection title="Light colors" description="The usual choice for inline feedback.">
            <div class="flex w-full flex-col gap-2">
                <Alert
                    v-for="item in light"
                    :key="item.color"
                    :color="item.color"
                    class="rounded-md"
                >
                    <template #icon>
                        <iconify-icon :icon="item.icon"></iconify-icon>
                    </template>
                    <span class="grow">{{ item.message }}</span>
                    <span class="font-mono text-xs opacity-60">{{ item.color }}</span>
                </Alert>
            </div>
        </DemoSection>

        <DemoSection title="Solid colors" description="For high-emphasis, page-level messages.">
            <div class="grid w-full gap-2 sm:grid-cols-2">
                <Alert
                    v-for="color in solid"
                    :key="color"
                    :color="color"
                    variant="solid"
                    size="base"
                    class="rounded-md ring-1 ring-inset"
                >
                    <template #icon>
                        <iconify-icon icon="lucide:bell-ring"></iconify-icon>
                    </template>
                    {{ color }}
                </Alert>
            </div>
        </DemoSection>

        <DemoSection
            title="Elevated colors"
            description="Tactile depth variant with a lit top edge and tinted shadow."
        >
            <div class="grid w-full gap-2 sm:grid-cols-2">
                <Alert
                    v-for="color in solid"
                    :key="color"
                    :color="color"
                    variant="elevated"
                    size="base"
                    class="rounded-md ring-1 ring-inset"
                >
                    <template #icon>
                        <iconify-icon icon="lucide:bell-ring"></iconify-icon>
                    </template>
                    {{ color }}
                </Alert>
            </div>
        </DemoSection>

        <DemoSection title="Sizes" description="Scales padding, text and icon.">
            <div class="flex w-full flex-col items-start gap-2">
                <Alert v-for="size in sizes" :key="size" :size="size" class="rounded-md">
                    <template #icon>
                        <iconify-icon icon="lucide:info"></iconify-icon>
                    </template>
                    Size {{ size }}
                </Alert>
            </div>
        </DemoSection>

        <DemoSection title="Without icon">
            <Alert color="gray" class="w-full rounded-md">
                Scheduled maintenance on Sunday from 2:00 to 4:00 UTC.
            </Alert>
        </DemoSection>

        <DemoSection
            title="Title, description and actions"
            description="The content is a slot: compose freely. Links are underlined automatically."
        >
            <Alert color="amber" class="w-full rounded-lg ring-1 ring-inset">
                <template #icon>
                    <iconify-icon icon="lucide:triangle-alert"></iconify-icon>
                </template>
                <div class="flex grow flex-col gap-1">
                    <p class="font-semibold">Your subscription is about to expire</p>
                    <p class="text-sm">
                        Renew before June 30 to keep access to your projects.
                        <a href="#title-description-and-actions">Learn more</a>
                    </p>
                    <div class="mt-2 flex gap-2">
                        <Button size="sm" color="amber" class="rounded-md">Renew now</Button>
                        <Button
                            size="sm"
                            color="transparent"
                            class="rounded-md hover:bg-amber-400/20"
                        >
                            Remind me later
                        </Button>
                    </div>
                </div>
            </Alert>
        </DemoSection>

        <DemoSection title="Dismissible" description="Add a close button and a v-if.">
            <div class="w-full">
                <Alert v-if="open" color="sky" class="items-center rounded-md">
                    <template #icon>
                        <iconify-icon icon="lucide:info"></iconify-icon>
                    </template>
                    <span class="grow">You can dismiss this message.</span>
                    <Button
                        size="xs"
                        color="transparent"
                        class="-my-1 rounded-md hover:bg-sky-400/20"
                        aria-label="Dismiss"
                        @click="open = false"
                    >
                        <template #icon>
                            <iconify-icon icon="lucide:x"></iconify-icon>
                        </template>
                    </Button>
                </Alert>
                <Button
                    v-else
                    size="sm"
                    color="white"
                    class="rounded-md ring-1 ring-inset"
                    @click="open = true"
                >
                    Show again
                </Button>
            </div>
        </DemoSection>

        <DemoSection title="Styles" description="Shape and accents are utility classes.">
            <div class="grid w-full gap-3 sm:grid-cols-2">
                <Alert
                    v-for="style in styles"
                    :key="style.label"
                    :color="style.color"
                    :variant="style.variant"
                    :class="style.class"
                >
                    {{ style.label }}
                </Alert>
            </div>
        </DemoSection>
    </DemoPage>
</template>
