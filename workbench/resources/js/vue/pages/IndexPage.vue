<script setup lang="ts">
import {
    Accordion,
    AccordionButton,
    AccordionContent,
    Alert,
    AlertContent,
    AlertIcon,
    Badge,
    Button,
    ButtonBadge,
    ButtonContent,
    ButtonCopy,
    ButtonCopyIcon,
    ButtonIcon,
    Checkbox,
    Choice,
    ChoiceContent,
    ChoiceControl,
    ChoiceHelp,
    ChoiceItem,
    ChoiceLabel,
    Field,
    FieldHelp,
    FieldLabel,
    Input,
    InputCard,
    InputGroup,
    InputIcon,
    Popover,
    Radio,
    Range,
    RangeInput,
    RangeProgress,
    RangeTicks,
    RangeTooltip,
    RangeTooltipContent,
    Select,
    Switch,
    Tag,
    TagContent,
    TagIcon,
    Textarea,
    Tooltip,
} from "@/vue/index";
import DemoCell from "../demo/DemoCell.vue";
import { components, url } from "../registry";

const faq = [
    {
        question: "What is Blade Kit?",
        answer: "Blade and Vue components built on Tailwind CSS.",
    },
    {
        question: "Does it need Alpine?",
        answer: "Only the Blade flavor, for interactive components.",
    },
];

const plans = [
    { name: "Hobby", price: "Free forever" },
    { name: "Pro", price: "€12 / month" },
];
</script>

<template>
    <header class="flex items-center justify-between gap-3 border-b border-gray-200 px-4 py-3">
        <div class="flex items-baseline gap-2">
            <h1 class="font-bold">Blade Kit</h1>
            <span class="text-sm text-gray-500">{{ components.length }} Vue examples</span>
        </div>

        <div class="flex rounded-lg bg-gray-200/70 p-1 text-sm *:rounded-md">
            <Button
                tag="a"
                href="/"
                size="sm"
                color="transparent"
                class="text-gray-600 hover:text-gray-900"
            >
                <ButtonContent>Blade</ButtonContent>
            </Button>
            <Button
                tag="a"
                :href="url()"
                size="sm"
                color="white"
                class="shadow-sm ring-1 ring-inset"
            >
                <ButtonContent>Vue</ButtonContent>
            </Button>
            <Button
                tag="a"
                href="/react"
                size="sm"
                color="transparent"
                class="text-gray-600 hover:text-gray-900"
            >
                <ButtonContent>React</ButtonContent>
            </Button>
        </div>
    </header>

    <div class="overflow-hidden">
        <div class="-mr-px grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
            <DemoCell title="Button" :href="url('button')">
                <div class="flex flex-wrap items-center justify-center gap-2">
                    <Button color="black" class="rounded-md">
                        <ButtonIcon>
                            <iconify-icon icon="lucide:plus"></iconify-icon>
                        </ButtonIcon>
                        <ButtonContent>New project</ButtonContent>
                    </Button>
                    <Button color="white" class="rounded-md ring-1 ring-inset">
                        <ButtonContent>Cancel</ButtonContent>
                    </Button>
                </div>

                <div class="flex flex-wrap items-center justify-center gap-2">
                    <Button color="rose" variant="light" size="sm" class="rounded-md">
                        <ButtonIcon>
                            <iconify-icon icon="lucide:trash-2"></iconify-icon>
                        </ButtonIcon>
                        <ButtonContent>Delete</ButtonContent>
                    </Button>
                    <Button color="white" size="sm" class="rounded-md ring-1 ring-inset" loading>
                        <ButtonContent>Saving</ButtonContent>
                    </Button>
                    <ButtonCopy
                        copy="npm install"
                        color="white"
                        size="sm"
                        class="rounded-full ring-1 ring-inset"
                        aria-label="Copy"
                    >
                        <template #default>
                            <ButtonCopyIcon>
                                <iconify-icon icon="lucide:clipboard"></iconify-icon>
                                <iconify-icon icon="lucide:check"></iconify-icon>
                            </ButtonCopyIcon>
                        </template>
                        <template #tooltip="{ copied }">{{ copied ? "Copied!" : "Copy" }}</template>
                    </ButtonCopy>
                </div>
            </DemoCell>

            <DemoCell title="Popover" :href="url('popover')">
                <Popover placement="bottom-start" role="menu" class="w-48">
                    <template #default="{ trigger, toggle }">
                        <Button
                            v-bind="trigger"
                            color="white"
                            class="rounded-md ring-1 ring-inset"
                            @click="toggle"
                        >
                            <ButtonContent>Options</ButtonContent>
                            <ButtonIcon>
                                <iconify-icon icon="lucide:chevron-down"></iconify-icon>
                            </ButtonIcon>
                        </Button>
                    </template>

                    <template #popover="{ hide }">
                        <div
                            class="flex flex-col gap-0.5 rounded-lg border border-gray-200 bg-white p-1 shadow-lg"
                        >
                            <Button
                                v-for="item in [
                                    { icon: 'lucide:square-pen', label: 'Edit' },
                                    { icon: 'lucide:copy', label: 'Duplicate' },
                                ]"
                                :key="item.label"
                                size="sm"
                                color="transparent"
                                role="menuitem"
                                class="w-full rounded-md hover:bg-gray-100"
                                @click="hide"
                            >
                                <ButtonIcon>
                                    <iconify-icon :icon="item.icon"></iconify-icon>
                                </ButtonIcon>
                                <ButtonContent>{{ item.label }}</ButtonContent>
                            </Button>
                            <Button
                                size="sm"
                                color="transparent"
                                role="menuitem"
                                class="w-full rounded-md text-rose-600 hover:bg-rose-50"
                                @click="hide"
                            >
                                <ButtonIcon>
                                    <iconify-icon icon="lucide:trash-2"></iconify-icon>
                                </ButtonIcon>
                                <ButtonContent>Delete</ButtonContent>
                            </Button>
                        </div>
                    </template>
                </Popover>
            </DemoCell>

            <DemoCell title="Tooltip" :href="url('tooltip')">
                <div class="flex gap-1 rounded-lg bg-white p-1 shadow-sm ring-1 ring-gray-200">
                    <Tooltip
                        v-for="item in [
                            { icon: 'lucide:bold', label: 'Bold' },
                            { icon: 'lucide:italic', label: 'Italic' },
                            { icon: 'lucide:underline', label: 'Underline' },
                        ]"
                        :key="item.label"
                    >
                        <template #default="{ trigger }">
                            <Button
                                v-bind="trigger"
                                color="transparent"
                                size="sm"
                                class="rounded-md hover:bg-gray-100"
                                :aria-label="item.label"
                            >
                                <ButtonIcon>
                                    <iconify-icon :icon="item.icon"></iconify-icon>
                                </ButtonIcon>
                            </Button>
                        </template>
                        <template #tooltip>{{ item.label }}</template>
                    </Tooltip>
                </div>
            </DemoCell>

            <DemoCell title="Accordion" :href="url('accordion')">
                <div
                    class="w-full max-w-64 divide-y divide-gray-200 rounded-lg bg-white ring-1 ring-gray-200"
                >
                    <Accordion v-for="(item, i) in faq" :key="item.question" :expanded="i === 0">
                        <AccordionButton
                            color="transparent"
                            class="w-full font-semibold"
                            v-slot="{ expanded }"
                        >
                            <ButtonContent>{{ item.question }}</ButtonContent>
                            <ButtonIcon>
                                <iconify-icon
                                    icon="lucide:chevron-down"
                                    class="transition-transform"
                                    :class="{ 'rotate-180': expanded }"
                                ></iconify-icon>
                            </ButtonIcon>
                        </AccordionButton>

                        <AccordionContent class="px-3 pb-3 text-sm text-gray-600">{{
                            item.answer
                        }}</AccordionContent>
                    </Accordion>
                </div>
            </DemoCell>

            <DemoCell title="Input" :href="url('input')">
                <InputGroup class="w-full max-w-64 rounded-md ring-1 ring-inset">
                    <InputIcon>
                        <iconify-icon icon="lucide:search"></iconify-icon>
                    </InputIcon>
                    <input type="search" placeholder="Search" aria-label="Search" />
                    <Tag color="gray" class="rounded font-mono">
                        <TagContent>⌘K</TagContent>
                    </Tag>
                </InputGroup>

                <Input
                    color="white"
                    class="w-full max-w-64 rounded-md ring-1 ring-inset"
                    placeholder="you@example.com"
                    aria-label="Email"
                />
            </DemoCell>

            <DemoCell title="Textarea" :href="url('textarea')">
                <Textarea
                    color="white"
                    autosized
                    placeholder="Write a comment…"
                    class="w-full max-w-64 rounded-md ring-1 ring-inset"
                    aria-label="Comment"
                />
            </DemoCell>

            <DemoCell title="Select" :href="url('select')">
                <Select
                    default-value="France"
                    class="w-full max-w-48 rounded-md ring-1 ring-inset"
                    aria-label="Country"
                >
                    <option>France</option>
                    <option>Germany</option>
                    <option>Italy</option>
                    <option>Spain</option>
                </Select>
            </DemoCell>

            <DemoCell title="Checkbox" :href="url('checkbox')">
                <div class="flex flex-col gap-2">
                    <label class="flex gap-2">
                        <Checkbox default-checked />
                        Email notifications
                    </label>
                    <label class="flex gap-2">
                        <Checkbox />
                        Push notifications
                    </label>
                    <label class="flex gap-2 text-gray-400">
                        <Checkbox disabled />
                        SMS (unavailable)
                    </label>
                </div>
            </DemoCell>

            <DemoCell title="Radio" :href="url('radio')">
                <div class="flex flex-col gap-2">
                    <label
                        v-for="(frequency, i) in ['Daily', 'Weekly', 'Monthly']"
                        :key="frequency"
                        class="flex gap-2"
                    >
                        <Radio
                            name="index-frequency"
                            :value="frequency"
                            :default-checked="i === 1"
                        />
                        {{ frequency }}
                    </label>
                </div>
            </DemoCell>

            <DemoCell title="Switch" :href="url('switch')">
                <div class="flex flex-col gap-3">
                    <label class="flex items-center gap-3">
                        <Switch default-checked />
                        Wi-Fi
                    </label>
                    <label class="flex items-center gap-3">
                        <Switch color="sky" />
                        Bluetooth
                    </label>
                    <label class="flex items-center gap-3 text-gray-400">
                        <Switch default-checked disabled />
                        Airplane mode
                    </label>
                </div>
            </DemoCell>

            <DemoCell title="Range" :href="url('range')">
                <Range class="w-52 rounded-full">
                    <RangeInput
                        :step="10"
                        :model-value="40"
                        class="mb-1 w-full"
                        aria-label="Volume"
                    />
                    <RangeTicks class="px-2.5" />
                    <RangeTooltip>
                        <RangeTooltipContent class="rounded" />
                    </RangeTooltip>
                    <RangeProgress />
                </Range>
            </DemoCell>

            <DemoCell title="Input card" :href="url('input-card')">
                <div class="flex w-full max-w-64 flex-col gap-2">
                    <InputCard
                        v-for="(plan, i) in plans"
                        :key="plan.name"
                        class="rounded-lg ring-1 ring-inset"
                    >
                        <Radio name="index-plan" :value="plan.name" :default-checked="i === 1" />
                        <div class="-mt-0.5">
                            <p class="font-semibold">{{ plan.name }}</p>
                            <p class="text-sm text-gray-500">{{ plan.price }}</p>
                        </div>
                    </InputCard>
                </div>
            </DemoCell>

            <DemoCell title="Choice" :href="url('choice')">
                <Choice class="w-full max-w-64 rounded-lg bg-white ring-1 ring-gray-200">
                    <ChoiceItem
                        v-for="(option, i) in [
                            { name: 'Standard', delay: '4–6 days' },
                            { name: 'Express', delay: '2–3 days' },
                        ]"
                        :key="option.name"
                    >
                        <ChoiceControl>
                            <Radio
                                name="index-choice"
                                :value="option.name"
                                :default-checked="i === 1"
                            />
                            <ChoiceContent>
                                <ChoiceLabel>{{ option.name }}</ChoiceLabel>
                                <ChoiceHelp>{{ option.delay }}</ChoiceHelp>
                            </ChoiceContent>
                        </ChoiceControl>
                    </ChoiceItem>
                </Choice>
            </DemoCell>

            <DemoCell title="Field" :href="url('field')">
                <Field class="w-full max-w-64">
                    <FieldLabel for="index-username">Username</FieldLabel>
                    <Input
                        id="index-username"
                        class="rounded-md ring-1 ring-inset"
                        placeholder="jane_doe"
                    />
                    <FieldHelp>Visible on your public profile.</FieldHelp>
                </Field>
            </DemoCell>

            <DemoCell title="Alert" :href="url('alert')">
                <Alert color="emerald" size="md" class="w-full rounded-md">
                    <AlertIcon>
                        <iconify-icon icon="lucide:circle-check"></iconify-icon>
                    </AlertIcon>
                    <AlertContent>Your changes have been saved.</AlertContent>
                </Alert>

                <Alert color="rose" size="md" class="w-full rounded-md">
                    <AlertIcon>
                        <iconify-icon icon="lucide:triangle-alert"></iconify-icon>
                    </AlertIcon>
                    <AlertContent>Payment failed. Please update your card.</AlertContent>
                </Alert>
            </DemoCell>

            <DemoCell title="Badge" :href="url('badge')">
                <div class="flex items-center gap-4">
                    <Button
                        color="white"
                        class="rounded-full ring-1 ring-inset"
                        aria-label="Notifications (unread)"
                    >
                        <ButtonIcon>
                            <iconify-icon icon="lucide:bell"></iconify-icon>
                            <ButtonBadge :count="1" />
                        </ButtonIcon>
                    </Button>

                    <Badge :count="3" label="3 unread messages" />
                    <Badge :count="42" color="sky" label="42 new" />
                    <Badge :count="128" color="black" label="128 notifications" />
                </div>
            </DemoCell>

            <DemoCell title="Tag" :href="url('tag')">
                <div class="flex max-w-64 flex-wrap justify-center gap-2">
                    <Tag color="emerald" variant="light" class="rounded-full">
                        <TagContent>Active</TagContent>
                    </Tag>
                    <Tag color="amber" variant="light" class="rounded-full">
                        <TagContent>Pending</TagContent>
                    </Tag>
                    <Tag color="rose" variant="light" class="rounded-full">
                        <TagContent>Failed</TagContent>
                    </Tag>
                    <Tag color="white" class="rounded-full ring-1 ring-inset">
                        <TagIcon>
                            <iconify-icon icon="lucide:hash"></iconify-icon>
                        </TagIcon>
                        <TagContent>design</TagContent>
                        <Button
                            color="transparent"
                            size="2xs"
                            class="rounded-full hover:bg-gray-100"
                            aria-label="Remove design"
                        >
                            <ButtonIcon>
                                <iconify-icon icon="lucide:x"></iconify-icon>
                            </ButtonIcon>
                        </Button>
                    </Tag>
                </div>
            </DemoCell>

            <DemoCell title="Sizes" :href="url('sizes')">
                <div v-for="size in ['sm', 'md', 'lg']" :key="size" class="flex items-start gap-2">
                    <Button :size="size" class="rounded-md">
                        <ButtonContent>Button</ButtonContent>
                    </Button>
                    <Tag :size="size" color="white" class="rounded-md">
                        <TagContent>Tag</TagContent>
                    </Tag>
                    <Input
                        :size="size"
                        class="w-24 rounded-md"
                        placeholder="Input"
                        :aria-label="`${size} input`"
                    />
                </div>
            </DemoCell>

            <DemoCell title="Colors" :href="url('colors')">
                <div
                    v-for="color in ['sky', 'emerald', 'rose']"
                    :key="color"
                    class="flex *:first:rounded-l-md *:last:rounded-r-md"
                >
                    <Button :color="color">
                        <ButtonContent>Button</ButtonContent>
                    </Button>
                    <Tag :color="color" size="md">
                        <TagContent>Tag</TagContent>
                    </Tag>
                    <Input
                        :color="color"
                        class="w-24"
                        placeholder="Input"
                        :aria-label="`${color} input`"
                    />
                </div>
            </DemoCell>
        </div>
    </div>
</template>
