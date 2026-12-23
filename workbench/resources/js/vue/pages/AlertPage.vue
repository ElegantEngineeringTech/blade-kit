<script setup lang="ts">
import { ref } from "vue";
import { Alert, AlertContent, AlertIcon, Button, ButtonContent, ButtonIcon } from "@/vue/index";
import DemoMatrix from "../demo/DemoMatrix.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const sizes = ["2xs", "xs", "sm", "md", "lg", "xl"];
const styles = [
    { color: "emerald", variant: "light", class: "rounded-none", label: "rounded-none" },
    { color: "emerald", variant: "light", class: "rounded-full px-4", label: "rounded-full" },
    { color: "white", variant: "solid", class: "rounded-md ring-1 ring-inset", label: "ring-1" },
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
        description="A message banner, composed from AlertIcon and AlertContent. sky (light variant) and size lg by default."
        :tags="['Alert', 'AlertIcon', 'AlertContent']"
    >
        <DemoSection
            title="Colors"
            description="Every color in every variant: light for inline feedback, solid and elevated for high-emphasis messages. There is no light style for white, black, glass and transparent: they fall back to solid."
        >
            <DemoMatrix v-slot="{ color, column: variant }">
                <Alert
                    :color="color"
                    :variant="variant"
                    size="md"
                    class="w-full min-w-52 rounded-md"
                >
                    <AlertIcon>
                        <iconify-icon icon="lucide:info"></iconify-icon>
                    </AlertIcon>
                    <AlertContent>Your trial ends soon.</AlertContent>
                </Alert>
            </DemoMatrix>
        </DemoSection>

        <DemoSection title="Sizes" description="Scales padding, text and icon.">
            <div class="flex w-full flex-col items-start gap-2">
                <Alert v-for="size in sizes" :key="size" :size="size" class="rounded-md">
                    <AlertIcon>
                        <iconify-icon icon="lucide:info"></iconify-icon>
                    </AlertIcon>
                    <AlertContent>Size {{ size }}</AlertContent>
                </Alert>
            </div>
        </DemoSection>

        <DemoSection title="Without icon">
            <Alert color="gray" class="w-full rounded-md">
                <AlertContent>Scheduled maintenance on Sunday from 2:00 to 4:00 UTC.</AlertContent>
            </Alert>
        </DemoSection>

        <DemoSection
            title="Title, description and actions"
            description="Put anything in AlertContent. Links are underlined automatically."
        >
            <Alert color="amber" class="w-full rounded-lg">
                <AlertIcon>
                    <iconify-icon icon="lucide:triangle-alert"></iconify-icon>
                </AlertIcon>
                <AlertContent class="flex flex-col gap-1">
                    <p class="font-semibold">Your subscription is about to expire</p>
                    <p class="text-sm">
                        Renew before June 30 to keep access to your projects.
                        <a href="#title-description-and-actions">Learn more</a>
                    </p>
                    <div class="mt-2 flex gap-2">
                        <Button size="sm" color="amber" class="rounded-md">
                            <ButtonContent>Renew now</ButtonContent>
                        </Button>
                        <Button
                            size="sm"
                            color="transparent"
                            class="rounded-md hover:bg-amber-400/20"
                        >
                            <ButtonContent>Remind me later</ButtonContent>
                        </Button>
                    </div>
                </AlertContent>
            </Alert>
        </DemoSection>

        <DemoSection
            title="Dismissible"
            description="Add a button directly in the alert, and a v-if. It has the same space on every side."
        >
            <div class="w-full">
                <Alert v-if="open" color="sky" class="rounded-md">
                    <AlertIcon>
                        <iconify-icon icon="lucide:info"></iconify-icon>
                    </AlertIcon>
                    <AlertContent>You can dismiss this message.</AlertContent>
                    <Button
                        size="xs"
                        color="transparent"
                        class="rounded-md hover:bg-sky-400/20"
                        aria-label="Dismiss"
                        @click="open = false"
                    >
                        <ButtonIcon>
                            <iconify-icon icon="lucide:x"></iconify-icon>
                        </ButtonIcon>
                    </Button>
                </Alert>
                <Button
                    v-else
                    size="sm"
                    color="white"
                    class="rounded-md ring-1 ring-inset"
                    @click="open = true"
                >
                    <ButtonContent>Show again</ButtonContent>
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
                    <AlertContent>{{ style.label }}</AlertContent>
                </Alert>
            </div>
        </DemoSection>
    </DemoPage>
</template>
