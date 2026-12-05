<script setup lang="ts">
import { ref } from "vue";
import { Checkbox, InputCard, Radio } from "@/vue/index";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const shippings = [
    { name: "Standard", delay: "4–6 business days", price: "Free" },
    { name: "Express", delay: "2–3 business days", price: "€9.90" },
    { name: "Overnight", delay: "Next business day", price: "€24.90" },
];
const shipping = ref("Standard");

const addons = [
    { icon: "heroicons:shield-check", name: "Insurance" },
    { icon: "heroicons:gift", name: "Gift wrap" },
    { icon: "lucide:leaf", name: "Carbon offset" },
];

const plans = [
    { name: "Hobby", price: "€0", description: "For side projects." },
    { name: "Pro", price: "€12", description: "For professionals and small teams." },
    { name: "Business", price: "€49", description: "Advanced controls and support." },
];
const plan = ref("Pro");

const accents = [
    {
        name: "emerald",
        class: "has-checked:bg-emerald-50 has-checked:ring-emerald-500 has-checked:text-emerald-900",
    },
    {
        name: "rose",
        class: "has-checked:bg-rose-50 has-checked:ring-rose-500 has-checked:text-rose-900",
    },
    {
        name: "sky",
        class: "has-checked:bg-sky-50 has-checked:ring-sky-500 has-checked:text-sky-900",
    },
];
</script>

<template>
    <DemoPage
        title="Input card"
        description="A clickable label that frames a radio or checkbox with rich content. It highlights itself when the input inside is checked."
        :tags="['InputCard']"
    >
        <DemoSection title="Radio cards" description="One choice among several.">
            <fieldset class="flex w-full max-w-md flex-col gap-2">
                <legend class="sr-only">Shipping</legend>
                <InputCard
                    v-for="option in shippings"
                    :key="option.name"
                    class="rounded-lg ring-1 ring-inset"
                >
                    <Radio
                        name="card-shipping"
                        :value="option.name"
                        :checked="shipping === option.name"
                        @change="shipping = option.name"
                    />
                    <div class="-mt-0.5 grow">
                        <p class="font-semibold">{{ option.name }}</p>
                        <p class="text-sm text-gray-500">{{ option.delay }}</p>
                    </div>
                    <p class="font-semibold">{{ option.price }}</p>
                </InputCard>
            </fieldset>
            <p class="w-full font-mono text-xs text-gray-500">shipping: {{ shipping }}</p>
        </DemoSection>

        <DemoSection title="Checkbox cards" description="Any number of choices.">
            <fieldset class="grid w-full gap-2 sm:grid-cols-3">
                <legend class="sr-only">Add-ons</legend>
                <InputCard
                    v-for="(addon, i) in addons"
                    :key="addon.name"
                    class="flex-col rounded-lg ring-1 ring-inset"
                >
                    <div class="flex w-full items-start justify-between">
                        <iconify-icon :icon="addon.icon" class="text-2xl"></iconify-icon>
                        <Checkbox name="card-addons[]" :value="addon.name" :checked="i === 1" />
                    </div>
                    <p class="font-semibold">{{ addon.name }}</p>
                </InputCard>
            </fieldset>
        </DemoSection>

        <DemoSection
            title="Pricing plans"
            description="Hide the radio and let the card carry the state."
        >
            <fieldset class="grid w-full gap-3 md:grid-cols-3">
                <legend class="sr-only">Plan</legend>
                <InputCard
                    v-for="option in plans"
                    :key="option.name"
                    class="flex-col gap-1 rounded-xl p-4 ring-1 ring-inset has-checked:bg-sky-50 has-checked:ring-2 has-checked:ring-sky-500"
                >
                    <Radio
                        name="card-plan"
                        :value="option.name"
                        :checked="plan === option.name"
                        class="sr-only"
                        @change="plan = option.name"
                    />
                    <p class="font-semibold">{{ option.name }}</p>
                    <p>
                        <span class="text-3xl font-bold">{{ option.price }}</span>
                        <span class="text-sm text-gray-500"> / month</span>
                    </p>
                    <p class="text-sm text-gray-500">{{ option.description }}</p>
                </InputCard>
            </fieldset>
        </DemoSection>

        <DemoSection
            title="Custom checked style"
            description="Override the defaults with has-checked: utilities."
        >
            <div class="flex flex-wrap gap-2">
                <InputCard
                    v-for="accent in accents"
                    :key="accent.name"
                    class="items-center rounded-full px-4 py-2 ring-1 ring-inset"
                    :class="accent.class"
                >
                    <Checkbox
                        name="card-colors[]"
                        :value="accent.name"
                        checked
                        class="text-current"
                    />
                    {{ accent.name }}
                </InputCard>
            </div>
        </DemoSection>

        <DemoSection
            title="Disabled"
            description="Style a disabled card with has-disabled: utilities."
        >
            <InputCard
                class="w-full max-w-md rounded-lg ring-1 ring-inset has-disabled:cursor-not-allowed has-disabled:opacity-50 has-disabled:hover:bg-white"
            >
                <Radio name="card-disabled" disabled />
                <div class="-mt-0.5">
                    <p class="font-semibold">Enterprise</p>
                    <p class="text-sm text-gray-500">Contact sales to enable this plan.</p>
                </div>
            </InputCard>
        </DemoSection>
    </DemoPage>
</template>
