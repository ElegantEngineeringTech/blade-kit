<script setup lang="ts">
import { ref } from "vue";
import {
    Button,
    ButtonContent,
    Checkbox,
    Choice,
    ChoiceContent,
    ChoiceControl,
    ChoiceHelp,
    ChoiceItem,
    ChoiceLabel,
    Field,
    FieldLabel,
    Radio,
} from "@/vue/index";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const contract = ref("acme");

const sizes = ["2xs", "xs", "sm", "md", "lg", "xl"];
const colors = ["black", "gray", "sky", "emerald", "rose", "purple", "amber", "transparent"];

const privacyOptions = [
    { title: "Public", help: "Anyone on the internet can view this project." },
    { title: "Team", help: "Only members of your workspace have access." },
    { title: "Private", help: "Only you can see and edit this project." },
];
const privacy = ref("Team");
</script>

<template>
    <DemoPage
        title="Choice"
        description="A bare container and composable item building blocks for radio, checkbox or switch lists. Style the container yourself with Tailwind utilities."
        :tags="[
            'Choice',
            'ChoiceItem',
            'ChoiceControl',
            'ChoiceContent',
            'ChoiceLabel',
            'ChoiceHelp',
        ]"
    >
        <DemoSection
            title="Radio list"
            description="Wrap the input and content in ChoiceControl so the row stays clickable with no id/for needed, while trailing buttons sit outside the label."
        >
            <Field class="w-full max-w-2xl">
                <FieldLabel>Type de contrat</FieldLabel>

                <Choice size="xl" class="rounded-lg bg-white shadow-xs ring-1 ring-gray-200">
                    <ChoiceItem>
                        <ChoiceControl>
                            <Radio v-model="contract" name="vue-contract" value="youdji" />
                            <ChoiceContent>
                                <ChoiceLabel>Contrat Youdji</ChoiceLabel>
                                <ChoiceHelp>Pré-rempli · e-signature</ChoiceHelp>
                            </ChoiceContent>
                        </ChoiceControl>
                    </ChoiceItem>

                    <ChoiceItem>
                        <ChoiceControl>
                            <Radio v-model="contract" name="vue-contract" value="acme" />
                            <ChoiceContent>
                                <ChoiceLabel>Acme - FR</ChoiceLabel>
                                <ChoiceHelp>Contrat client · e-signature</ChoiceHelp>
                            </ChoiceContent>
                        </ChoiceControl>
                        <div class="flex shrink-0 items-center gap-3 pe-3">
                            <span class="text-sm text-gray-500">
                                Réf. <strong class="font-semibold text-gray-900">C-512</strong>
                            </span>
                            <Button size="sm" color="white" class="rounded-md">
                                <ButtonContent>Prévisualiser</ButtonContent>
                            </Button>
                        </div>
                    </ChoiceItem>

                    <ChoiceItem>
                        <ChoiceControl>
                            <Radio v-model="contract" name="vue-contract" value="other" />
                            <ChoiceContent>
                                <ChoiceLabel>Autre contrat</ChoiceLabel>
                                <ChoiceHelp>Déposer un PDF</ChoiceHelp>
                            </ChoiceContent>
                        </ChoiceControl>
                    </ChoiceItem>
                </Choice>
            </Field>
            <p class="w-full font-mono text-xs text-gray-500">contract: {{ contract }}</p>
        </DemoSection>

        <DemoSection
            title="Sizes"
            description="Matches button, input and select heights at every size (2xs to xl)."
        >
            <div class="flex w-full max-w-md flex-col gap-3">
                <div v-for="size in sizes" :key="size" class="flex items-center gap-3">
                    <span class="w-8 shrink-0 font-mono text-xs text-gray-500">{{ size }}</span>
                    <Choice :size="size" class="grow rounded-lg bg-white ring-1 ring-gray-200">
                        <ChoiceItem>
                            <ChoiceControl>
                                <Radio :name="`vue-choice-size-${size}`" default-checked />
                                <ChoiceContent>
                                    <ChoiceLabel>Choice {{ size }}</ChoiceLabel>
                                    <ChoiceHelp>Helper text</ChoiceHelp>
                                </ChoiceContent>
                            </ChoiceControl>
                        </ChoiceItem>
                    </Choice>
                </div>
            </div>
        </DemoSection>

        <DemoSection
            title="Stacked helper"
            description="Add flex-col on ChoiceContent to stack the helper below the label, and items-start on ChoiceControl to align the radio with the first line."
        >
            <Choice class="w-full max-w-md rounded-lg bg-white ring-1 ring-gray-200">
                <ChoiceItem v-for="option in privacyOptions" :key="option.title">
                    <ChoiceControl class="items-start">
                        <Radio v-model="privacy" name="vue-choice-privacy" :value="option.title" />
                        <ChoiceContent class="flex-col">
                            <ChoiceLabel>{{ option.title }}</ChoiceLabel>
                            <ChoiceHelp>{{ option.help }}</ChoiceHelp>
                        </ChoiceContent>
                    </ChoiceControl>
                </ChoiceItem>
            </Choice>
        </DemoSection>

        <DemoSection
            title="Checkboxes and disabled"
            description="Works with checkboxes or switches too. Disabled inputs dim the row and disable hover."
        >
            <Choice class="w-full max-w-md rounded-lg bg-white ring-1 ring-gray-200">
                <ChoiceItem>
                    <ChoiceControl>
                        <Checkbox name="vue-choice-notifications[]" value="email" default-checked />
                        <ChoiceContent>
                            <ChoiceLabel>Email</ChoiceLabel>
                            <ChoiceHelp>Daily summary</ChoiceHelp>
                        </ChoiceContent>
                    </ChoiceControl>
                </ChoiceItem>

                <ChoiceItem>
                    <ChoiceControl>
                        <Checkbox name="vue-choice-notifications[]" value="push" />
                        <ChoiceContent>
                            <ChoiceLabel>Push</ChoiceLabel>
                            <ChoiceHelp>Instant alerts</ChoiceHelp>
                        </ChoiceContent>
                    </ChoiceControl>
                </ChoiceItem>

                <ChoiceItem>
                    <ChoiceControl>
                        <Checkbox name="vue-choice-notifications[]" value="sms" disabled />
                        <ChoiceContent>
                            <ChoiceLabel>SMS</ChoiceLabel>
                            <ChoiceHelp>Unavailable on this plan</ChoiceHelp>
                        </ChoiceContent>
                    </ChoiceControl>
                </ChoiceItem>
            </Choice>
        </DemoSection>

        <DemoSection
            title="Colors"
            description="Set color on Choice (or override it on a single ChoiceItem) to color the checked left indicator. Use transparent to hide it."
        >
            <div class="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
                <Choice
                    v-for="color in colors"
                    :key="color"
                    :color="color"
                    class="rounded-lg bg-white ring-1 ring-gray-200"
                >
                    <ChoiceItem>
                        <ChoiceControl>
                            <Radio
                                :name="`vue-choice-color-${color}`"
                                :value="color"
                                default-checked
                            />
                            <ChoiceContent>
                                <ChoiceLabel>{{ color }}</ChoiceLabel>
                            </ChoiceContent>
                        </ChoiceControl>
                    </ChoiceItem>
                </Choice>
            </div>
        </DemoSection>
    </DemoPage>
</template>
