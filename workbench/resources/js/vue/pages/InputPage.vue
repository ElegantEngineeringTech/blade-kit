<script setup lang="ts">
import { ref } from "vue";
import {
    Button,
    ButtonContent,
    ButtonIcon,
    Input,
    InputGroup,
    InputIcon,
    Select,
    Tag,
    TagContent,
} from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoMatrix from "../demo/DemoMatrix.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const sizes = ["2xs", "xs", "sm", "md", "lg", "xl"];

const name = ref("");
const passwordVisible = ref(false);
const search = ref("");
</script>

<template>
    <DemoPage
        title="Input"
        description="Input is a bare styled input. InputGroup is a group: put your own input in it, with icons, tags, buttons or text around it."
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

        <DemoSection
            title="Colors"
            description="white by default. The color also tints the placeholder and the icon. There is no light style for white, black, glass and transparent: they fall back to solid."
        >
            <DemoMatrix v-slot="{ color, column: variant }">
                <InputGroup :color="color" :variant="variant" class="w-full min-w-40 rounded-md">
                    <InputIcon>
                        <iconify-icon icon="lucide:search"></iconify-icon>
                    </InputIcon>
                    <input
                        type="text"
                        placeholder="Placeholder"
                        :aria-label="`${color} ${variant} input`"
                    />
                </InputGroup>
            </DemoMatrix>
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
            description="Place InputIcon before or after the input; the group handles the spacing, and clicking an icon focuses the input."
        >
            <DemoItem label="leading">
                <InputGroup class="w-60 rounded-md ring-1 ring-inset">
                    <InputIcon>
                        <iconify-icon icon="lucide:mail"></iconify-icon>
                    </InputIcon>
                    <input type="email" placeholder="you@example.com" aria-label="Email" />
                </InputGroup>
            </DemoItem>

            <DemoItem label="trailing">
                <InputGroup class="w-60 rounded-md ring-1 ring-inset">
                    <input type="text" placeholder="Pick a date" aria-label="Date" />
                    <InputIcon>
                        <iconify-icon icon="lucide:calendar"></iconify-icon>
                    </InputIcon>
                </InputGroup>
            </DemoItem>

            <DemoItem label="both">
                <InputGroup class="w-60 rounded-md ring-1 ring-inset">
                    <InputIcon>
                        <iconify-icon icon="lucide:search"></iconify-icon>
                    </InputIcon>
                    <input type="search" placeholder="Search" aria-label="Search" />
                    <InputIcon>
                        <iconify-icon icon="lucide:sliders-horizontal"></iconify-icon>
                    </InputIcon>
                </InputGroup>
            </DemoItem>
        </DemoSection>

        <DemoSection title="Icon sizes" description="Icons scale with the size prop.">
            <DemoItem v-for="size in sizes" :key="size" :label="size">
                <InputGroup :size="size" class="w-44 rounded-md ring-1 ring-inset">
                    <InputIcon>
                        <iconify-icon icon="lucide:search"></iconify-icon>
                    </InputIcon>
                    <input type="search" placeholder="Search" :aria-label="`${size} search`" />
                </InputGroup>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Add-ons"
            description="Put tags, buttons, selects or shortcuts directly before or after the input."
        >
            <DemoItem label="tag">
                <InputGroup class="w-60 rounded-md ring-1 ring-inset">
                    <Tag size="sm" color="gray" class="rounded">
                        <TagContent>EUR</TagContent>
                    </Tag>
                    <input type="number" placeholder="0.00" aria-label="Amount" />
                </InputGroup>
            </DemoItem>

            <DemoItem label="text">
                <InputGroup class="w-64 rounded-md ring-1 ring-inset">
                    <span class="border-r border-gray-200 py-2 pl-3 pr-2 text-gray-500"
                        >https://</span
                    >
                    <input type="text" placeholder="example.com" aria-label="Website" />
                </InputGroup>
            </DemoItem>

            <DemoItem label="select">
                <InputGroup class="w-72 rounded-md ring-1 ring-inset">
                    <Select
                        default-value="🇫🇷 +33"
                        color="transparent"
                        size="sm"
                        class="rounded"
                        aria-label="Country code"
                    >
                        <option>🇫🇷 +33</option>
                        <option>🇩🇪 +49</option>
                        <option>🇬🇧 +44</option>
                    </Select>
                    <input type="tel" placeholder="6 12 34 56 78" aria-label="Phone number" />
                </InputGroup>
            </DemoItem>

            <DemoItem label="button">
                <InputGroup class="w-72 rounded-md ring-1 ring-inset">
                    <InputIcon>
                        <iconify-icon icon="lucide:sparkle"></iconify-icon>
                    </InputIcon>
                    <input type="text" placeholder="Ask anything" aria-label="Prompt" />
                    <Button size="sm" color="black" class="rounded">
                        <ButtonContent>Ask</ButtonContent>
                        <ButtonIcon>
                            <iconify-icon icon="lucide:arrow-right"></iconify-icon>
                        </ButtonIcon>
                    </Button>
                </InputGroup>
            </DemoItem>

            <DemoItem label="shortcut">
                <InputGroup color="gray" class="w-60 rounded-md">
                    <InputIcon>
                        <iconify-icon icon="lucide:search"></iconify-icon>
                    </InputIcon>
                    <input
                        v-model="search"
                        type="search"
                        placeholder="Search docs"
                        aria-label="Search docs"
                    />
                    <Tag v-if="!search" color="white" class="rounded font-mono ring-1 ring-inset">
                        <TagContent>⌘K</TagContent>
                    </Tag>
                </InputGroup>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Password"
            description="Combine an end button with a ref to toggle visibility."
        >
            <InputGroup class="w-64 rounded-md ring-1 ring-inset">
                <InputIcon>
                    <iconify-icon icon="lucide:lock"></iconify-icon>
                </InputIcon>
                <input
                    :type="passwordVisible ? 'text' : 'password'"
                    value="hunter2"
                    aria-label="Password"
                />
                <Button
                    size="sm"
                    color="transparent"
                    class="rounded text-gray-500 hover:text-gray-900"
                    :aria-label="passwordVisible ? 'Hide password' : 'Show password'"
                    @click="passwordVisible = !passwordVisible"
                >
                    <ButtonIcon>
                        <iconify-icon
                            :icon="passwordVisible ? 'lucide:eye-off' : 'lucide:eye'"
                        ></iconify-icon>
                    </ButtonIcon>
                </Button>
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
                    class="w-48 rounded-md"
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
            <InputGroup color="gray" class="w-56 rounded-full">
                <InputIcon>
                    <iconify-icon icon="lucide:search"></iconify-icon>
                </InputIcon>
                <input type="search" placeholder="rounded-full" aria-label="Pill search" />
            </InputGroup>
            <Input
                class="w-48 border-b-2 ring-0 focus:border-black"
                placeholder="underline"
                aria-label="Underline"
            />
        </DemoSection>
    </DemoPage>
</template>
