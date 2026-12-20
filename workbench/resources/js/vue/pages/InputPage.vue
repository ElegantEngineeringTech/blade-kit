<script setup lang="ts">
import { ref } from "vue";
import { Button, Input, InputGroup, InputIcon, Select, Tag } from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const colors = [
    { color: "white", variant: "solid" },
    { color: "gray", variant: "solid" },
    { color: "gray", variant: "light" },
    { color: "black", variant: "solid" },
    { color: "sky", variant: "light" },
    { color: "emerald", variant: "light" },
    { color: "rose", variant: "light" },
    { color: "white", variant: "elevated" },
    { color: "gray", variant: "elevated" },
    { color: "black", variant: "elevated" },
    { color: "transparent", variant: "solid" },
];
const sizes = ["2xs", "xs", "sm", "base", "lg", "xl"];

const name = ref("");
const passwordVisible = ref(false);
const search = ref("");
</script>

<template>
    <DemoPage
        title="Input"
        description="Input is a bare styled input. InputGroup wraps your own input with icons and start/end add-ons; InputIcon positions an icon inside it."
        :tags="['Input', 'InputGroup', 'InputIcon']"
    >
        <DemoSection
            title="Base input"
            description="A single element. Every extra attribute lands on the input itself."
        >
            <Input
                class="w-64 rounded-md ring-1 ring-inset"
                placeholder="Your name"
                aria-label="Your name"
            />
        </DemoSection>

        <DemoSection title="Colors" description="white by default.">
            <DemoItem
                v-for="item in colors"
                :key="`${item.color}-${item.variant}`"
                :label="item.variant !== 'solid' ? `${item.color} (${item.variant})` : item.color"
            >
                <Input
                    :color="item.color"
                    :variant="item.variant"
                    class="w-44 rounded-md ring-1 ring-inset"
                    placeholder="Placeholder"
                    :aria-label="`${item.color} ${item.variant} input`"
                />
            </DemoItem>
        </DemoSection>

        <DemoSection title="Sizes">
            <DemoItem v-for="size in sizes" :key="size" :label="size">
                <Input
                    :size="size"
                    class="w-40 rounded-md ring-1 ring-inset"
                    placeholder="Placeholder"
                    :aria-label="`${size} input`"
                />
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="v-model"
            description="Input supports v-model. Without one, default-value sets the initial value."
        >
            <DemoItem :label="`value: ${JSON.stringify(name)}`">
                <Input
                    v-model="name"
                    class="w-64 rounded-md ring-1 ring-inset"
                    placeholder="Type something"
                    aria-label="Name"
                />
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Icons"
            description="Place InputIcon before or after the input; padding adjusts automatically. The icon and icon-right slots do the same."
        >
            <DemoItem label="leading">
                <InputGroup class="w-60 items-center rounded-md ring-1 ring-inset">
                    <InputIcon>
                        <iconify-icon icon="lucide:mail"></iconify-icon>
                    </InputIcon>
                    <input type="email" placeholder="you@example.com" aria-label="Email" />
                </InputGroup>
            </DemoItem>

            <DemoItem label="trailing">
                <InputGroup class="w-60 items-center rounded-md ring-1 ring-inset">
                    <input type="text" placeholder="Pick a date" aria-label="Date" />
                    <InputIcon>
                        <iconify-icon icon="lucide:calendar"></iconify-icon>
                    </InputIcon>
                </InputGroup>
            </DemoItem>

            <DemoItem label="#icon + #icon-right">
                <InputGroup class="w-60 items-center rounded-md ring-1 ring-inset">
                    <template #icon>
                        <iconify-icon icon="lucide:search"></iconify-icon>
                    </template>
                    <input type="search" placeholder="Search" aria-label="Search" />
                    <template #icon-right>
                        <iconify-icon icon="lucide:sliders-horizontal"></iconify-icon>
                    </template>
                </InputGroup>
            </DemoItem>
        </DemoSection>

        <DemoSection title="Icon sizes" description="Icons scale with the size prop.">
            <DemoItem v-for="size in ['xs', 'sm', 'base', 'lg', 'xl']" :key="size" :label="size">
                <InputGroup :size="size" class="w-44 items-center rounded-md ring-1 ring-inset">
                    <InputIcon>
                        <iconify-icon icon="lucide:search"></iconify-icon>
                    </InputIcon>
                    <input type="search" placeholder="Search" :aria-label="`${size} search`" />
                </InputGroup>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Start and end add-ons"
            description="The start and end slots sit outside the text area: tags, buttons, selects, shortcuts."
        >
            <DemoItem label="#start: tag">
                <InputGroup class="w-60 items-center rounded-md ring-1 ring-inset">
                    <template #start>
                        <Tag size="sm" color="gray" class="ml-1 rounded">EUR</Tag>
                    </template>
                    <input type="number" placeholder="0.00" aria-label="Amount" />
                </InputGroup>
            </DemoItem>

            <DemoItem label="#start: text">
                <InputGroup class="w-64 items-center rounded-md ring-1 ring-inset">
                    <template #start>
                        <span class="border-r border-gray-200 py-2 pl-3 pr-2 text-gray-500"
                            >https://</span
                        >
                    </template>
                    <input type="text" placeholder="example.com" aria-label="Website" />
                </InputGroup>
            </DemoItem>

            <DemoItem label="#start: select">
                <InputGroup class="w-72 items-center rounded-md ring-1 ring-inset">
                    <template #start>
                        <Select
                            default-value="🇫🇷 +33"
                            color="transparent"
                            size="sm"
                            class="ml-1 rounded"
                            aria-label="Country code"
                        >
                            <option>🇫🇷 +33</option>
                            <option>🇩🇪 +49</option>
                            <option>🇬🇧 +44</option>
                        </Select>
                    </template>
                    <input type="tel" placeholder="6 12 34 56 78" aria-label="Phone number" />
                </InputGroup>
            </DemoItem>

            <DemoItem label="#end: button">
                <InputGroup class="w-72 items-center rounded-md ring-1 ring-inset">
                    <InputIcon>
                        <iconify-icon icon="lucide:sparkle"></iconify-icon>
                    </InputIcon>
                    <input type="text" placeholder="Ask anything" aria-label="Prompt" />
                    <template #end>
                        <Button size="sm" color="black" class="mr-1 rounded">
                            Ask
                            <template #icon-right>
                                <iconify-icon icon="lucide:arrow-right"></iconify-icon>
                            </template>
                        </Button>
                    </template>
                </InputGroup>
            </DemoItem>

            <DemoItem label="#end: shortcut">
                <InputGroup color="gray" class="w-60 items-center rounded-md ring-1 ring-inset">
                    <InputIcon>
                        <iconify-icon icon="lucide:search"></iconify-icon>
                    </InputIcon>
                    <input
                        v-model="search"
                        type="search"
                        placeholder="Search docs"
                        aria-label="Search docs"
                    />
                    <template #end>
                        <Tag
                            v-if="!search"
                            color="white"
                            class="mr-2 rounded font-mono ring-1 ring-inset"
                        >
                            ⌘K
                        </Tag>
                    </template>
                </InputGroup>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Password"
            description="Combine an end button with a ref to toggle visibility."
        >
            <InputGroup class="w-64 items-center rounded-md ring-1 ring-inset">
                <InputIcon>
                    <iconify-icon icon="lucide:lock"></iconify-icon>
                </InputIcon>
                <input
                    :type="passwordVisible ? 'text' : 'password'"
                    value="hunter2"
                    aria-label="Password"
                />
                <template #end>
                    <Button
                        size="sm"
                        color="transparent"
                        class="mr-1 rounded text-gray-500 hover:text-gray-900"
                        :aria-label="passwordVisible ? 'Hide password' : 'Show password'"
                        @click="passwordVisible = !passwordVisible"
                    >
                        <template #icon>
                            <iconify-icon
                                :icon="passwordVisible ? 'lucide:eye-off' : 'lucide:eye'"
                            ></iconify-icon>
                        </template>
                    </Button>
                </template>
            </InputGroup>
        </DemoSection>

        <DemoSection title="States">
            <DemoItem label="focus (click me)">
                <Input
                    class="w-48 rounded-md ring-1 ring-inset"
                    placeholder="Focus me"
                    aria-label="Focus example"
                />
            </DemoItem>

            <DemoItem label="disabled">
                <Input
                    disabled
                    class="w-48 rounded-md ring-1 ring-inset disabled:opacity-50"
                    default-value="Disabled"
                    aria-label="Disabled"
                />
            </DemoItem>

            <DemoItem label="readonly">
                <Input
                    color="gray"
                    readonly
                    class="w-48 rounded-md ring-1 ring-inset"
                    default-value="Read only"
                    aria-label="Read only"
                />
            </DemoItem>

            <DemoItem label="invalid">
                <Input
                    aria-invalid="true"
                    class="w-48 rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500"
                    default-value="not-an-email"
                    aria-label="Invalid"
                />
            </DemoItem>
        </DemoSection>

        <DemoSection title="Shapes">
            <Input class="w-48 ring-1 ring-inset" placeholder="rounded-none" aria-label="Square" />
            <Input
                class="w-48 rounded-lg ring-1 ring-inset"
                placeholder="rounded-lg"
                aria-label="Rounded"
            />
            <InputGroup color="gray" class="w-56 items-center rounded-full">
                <InputIcon>
                    <iconify-icon icon="lucide:search"></iconify-icon>
                </InputIcon>
                <input type="search" placeholder="rounded-full" aria-label="Pill search" />
            </InputGroup>
            <Input
                class="w-48 border-b-2 focus:border-black"
                placeholder="underline"
                aria-label="Underline"
            />
        </DemoSection>
    </DemoPage>
</template>
