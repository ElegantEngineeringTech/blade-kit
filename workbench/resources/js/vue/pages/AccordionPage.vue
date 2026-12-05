<script setup lang="ts">
import { ref } from "vue";
import { Accordion, AccordionButton, Button, Field, Input, Switch } from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const faq = [
    {
        question: "What is Blade Kit?",
        answer: "A collection of Blade and Vue components with sensible defaults, styled through data attributes and utility classes.",
    },
    {
        question: "Do I need Alpine.js?",
        answer: "Not in Vue. The Blade components use it for popovers, accordions, ranges and the copy button.",
    },
    {
        question: "Can I use it with Inertia?",
        answer: "Yes. The Vue components are plain Vue 3 components with no router or store assumptions.",
    },
];

const sections = [
    { icon: "heroicons:user", title: "Account" },
    { icon: "heroicons:bell", title: "Notifications" },
    { icon: "heroicons:lock-closed", title: "Privacy" },
];

const details = ref(false);

// Only one item open at a time.
const steps = ["Cart", "Shipping", "Payment"];
const openStep = ref<string | null>("Cart");
</script>

<template>
    <DemoPage
        title="Accordion"
        description="A disclosure that shows and hides its content with a height animation. Ctrl+F finds text inside collapsed panels and opens them. Put your trigger in the button slot; slots receive expanded."
        :tags="['Accordion', 'AccordionButton']"
    >
        <DemoSection
            title="Basic"
            description="Collapsed by default. AccordionButton wires the click handler and aria attributes."
        >
            <Accordion class="w-full max-w-md rounded-lg ring-1 ring-gray-200">
                <template #button>
                    <AccordionButton color="transparent" class="w-full font-semibold">
                        Shipping details
                        <template #icon-right="{ expanded }">
                            <iconify-icon
                                icon="heroicons:chevron-down"
                                class="transition-transform"
                                :class="{ 'rotate-180': expanded }"
                            ></iconify-icon>
                        </template>
                    </AccordionButton>
                </template>

                <p class="px-3 pb-3 text-sm text-gray-600">
                    Orders ship within 2 business days. You will receive a tracking link by email.
                </p>
            </Accordion>
        </DemoSection>

        <DemoSection
            title="Button prop"
            description="Pass a string as button for a default trigger with a chevron."
        >
            <Accordion
                button="What is included?"
                class="w-full max-w-md rounded-lg ring-1 ring-gray-200"
            >
                <p class="px-3 pb-3 text-sm text-gray-600">
                    Every component in Blade and Vue flavors, with their CSS.
                </p>
            </Accordion>
        </DemoSection>

        <DemoSection title="Expanded" description="Open on first render with the expanded prop.">
            <Accordion expanded class="w-full max-w-md rounded-lg ring-1 ring-gray-200">
                <template #button>
                    <AccordionButton color="transparent" class="w-full font-semibold">
                        Order summary
                        <template #icon-right="{ expanded }">
                            <iconify-icon
                                icon="heroicons:chevron-down"
                                class="transition-transform"
                                :class="{ 'rotate-180': expanded }"
                            ></iconify-icon>
                        </template>
                    </AccordionButton>
                </template>

                <dl class="grid grid-cols-2 gap-1 px-3 pb-3 text-sm">
                    <dt class="text-gray-500">Subtotal</dt>
                    <dd class="text-right">€48.00</dd>
                    <dt class="text-gray-500">Shipping</dt>
                    <dd class="text-right">€4.90</dd>
                    <dt class="font-semibold">Total</dt>
                    <dd class="text-right font-semibold">€52.90</dd>
                </dl>
            </Accordion>
        </DemoSection>

        <DemoSection
            title="Controlled"
            description="v-model:expanded syncs the state with your own ref."
        >
            <DemoItem :label="`expanded: ${details}`">
                <div class="flex w-full max-w-md flex-col gap-3">
                    <Button
                        color="white"
                        class="self-start rounded-md ring-1 ring-inset"
                        @click="details = !details"
                    >
                        {{ details ? "Collapse" : "Expand" }} from outside
                    </Button>

                    <Accordion
                        v-model:expanded="details"
                        button="Technical details"
                        class="rounded-lg ring-1 ring-gray-200"
                    >
                        <p class="px-3 pb-3 text-sm text-gray-600">
                            Built with Tailwind CSS v4 and Vue 3. No runtime dependencies beyond
                            Floating UI for popovers.
                        </p>
                    </Accordion>
                </div>
            </DemoItem>
        </DemoSection>

        <DemoSection title="FAQ list" description="Stack accordions inside a divided container.">
            <div class="w-full max-w-xl divide-y divide-gray-200 rounded-lg ring-1 ring-gray-200">
                <Accordion v-for="item in faq" :key="item.question">
                    <template #button>
                        <AccordionButton
                            color="transparent"
                            size="lg"
                            class="w-full text-left font-semibold"
                        >
                            {{ item.question }}
                            <template #icon-right="{ expanded }">
                                <iconify-icon
                                    :icon="expanded ? 'heroicons:minus' : 'heroicons:plus'"
                                ></iconify-icon>
                            </template>
                        </AccordionButton>
                    </template>

                    <p class="px-3 pb-3 text-gray-600">{{ item.answer }}</p>
                </Accordion>
            </div>
        </DemoSection>

        <DemoSection
            title="One at a time"
            description="Bind each item to shared state to close the others when one opens."
        >
            <div class="w-full max-w-xl divide-y divide-gray-200 rounded-lg ring-1 ring-gray-200">
                <Accordion
                    v-for="(step, i) in steps"
                    :key="step"
                    :expanded="openStep === step"
                    @update:expanded="openStep = $event ? step : null"
                >
                    <template #button>
                        <AccordionButton color="transparent" class="w-full font-semibold">
                            <template #icon>
                                <span
                                    class="flex size-full items-center justify-center rounded-full bg-gray-100 text-xs"
                                >
                                    {{ i + 1 }}
                                </span>
                            </template>
                            {{ step }}
                        </AccordionButton>
                    </template>

                    <p class="px-3 pb-3 text-sm text-gray-600">Step {{ i + 1 }}: {{ step }}.</p>
                </Accordion>
            </div>
        </DemoSection>

        <DemoSection
            title="Separated cards"
            description="Same component, styled as individual cards with a leading icon."
        >
            <div class="flex w-full max-w-xl flex-col gap-2">
                <Accordion
                    v-for="(section, i) in sections"
                    :key="section.title"
                    :expanded="i === 0"
                    class="rounded-lg bg-white shadow-sm ring-1 ring-gray-200"
                >
                    <template #button>
                        <AccordionButton
                            color="transparent"
                            class="w-full rounded-lg font-semibold"
                        >
                            <template #icon>
                                <iconify-icon :icon="section.icon"></iconify-icon>
                            </template>
                            {{ section.title }}
                            <template #icon-right="{ expanded }">
                                <iconify-icon
                                    icon="heroicons:chevron-right"
                                    class="text-gray-400 transition-transform"
                                    :class="{ 'rotate-90': expanded }"
                                ></iconify-icon>
                            </template>
                        </AccordionButton>
                    </template>

                    <div class="flex flex-col gap-2 border-t border-gray-200 p-3 text-sm">
                        <label class="flex items-center justify-between gap-3">
                            Enable {{ section.title.toLowerCase() }} settings
                            <Switch :default-checked="i === 0" />
                        </label>
                    </div>
                </Accordion>
            </div>
        </DemoSection>

        <DemoSection
            title="Custom trigger"
            description="Any element can toggle the accordion: bind the trigger slot prop."
        >
            <Accordion class="w-full max-w-md">
                <template #button="{ expanded, trigger }">
                    <button
                        v-bind="trigger"
                        type="button"
                        class="text-sm font-semibold text-sky-600 hover:underline"
                    >
                        {{ expanded ? "Hide advanced options" : "Show advanced options" }}
                    </button>
                </template>

                <div class="mt-3 flex flex-col gap-3">
                    <Field label="Webhook URL" for="accordion-webhook">
                        <Input
                            id="accordion-webhook"
                            class="rounded-md ring-1 ring-inset"
                            placeholder="https://"
                        />
                    </Field>
                </div>
            </Accordion>
        </DemoSection>
    </DemoPage>
</template>
