<script setup lang="ts">
import { ref } from "vue";
import {
    Button,
    ButtonBadge,
    ButtonContent,
    ButtonCopy,
    ButtonCopyIcon,
    ButtonIcon,
    ButtonLoader,
    Tag,
    TagContent,
    Tooltip,
} from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoMatrix from "../demo/DemoMatrix.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const checkedColors = [
    "white",
    "black",
    "gray",
    "sky",
    "emerald",
    "rose",
    "purple",
    "yellow",
    "amber",
];
const sizes = ["2xs", "xs", "sm", "md", "lg", "xl"];

const sending = ref(false);
function send() {
    sending.value = true;
    setTimeout(() => (sending.value = false), 2000);
}

const formats = ref(["Bold"]);
const size = ref("M");
const period = ref("Week");
const view = ref("List");
const files = ref<string[]>([]);

function onFiles(event: Event) {
    files.value = Array.from((event.target as HTMLInputElement).files ?? []).map((f) => f.name);
}
</script>

<template>
    <DemoPage
        title="Button"
        description="Buttons, links, toggles and file pickers sharing one API. Radius and ring are left to you through utility classes, except on white and elevated, which have their own ring."
        :tags="[
            'Button',
            'ButtonIcon',
            'ButtonContent',
            'ButtonBadge',
            'ButtonLoader',
            'ButtonCopy',
            'ButtonCopyIcon',
        ]"
    >
        <DemoSection
            title="Colors"
            description="Every color in every variant. There is no light style for white, black, glass and transparent: they fall back to solid."
        >
            <DemoMatrix v-slot="{ color, column: variant }">
                <Button :color="color" :variant="variant" class="rounded-md">
                    <ButtonContent>Button</ButtonContent>
                </Button>
            </DemoMatrix>
        </DemoSection>

        <DemoSection title="Sizes" description="Controls padding, font size and icon size.">
            <DemoItem v-for="s in sizes" :key="s" :label="s">
                <Button :size="s" color="white" class="rounded-md ring-1 ring-inset">
                    <ButtonIcon>
                        <iconify-icon icon="lucide:sparkles"></iconify-icon>
                    </ButtonIcon>
                    <ButtonContent>Button</ButtonContent>
                </Button>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Shapes"
            description="Shape is pure utility classes: radius, ring and shadow."
        >
            <Button color="black">
                <ButtonContent>rounded-none</ButtonContent>
            </Button>
            <Button color="black" class="rounded">
                <ButtonContent>rounded</ButtonContent>
            </Button>
            <Button color="black" class="rounded-lg">
                <ButtonContent>rounded-lg</ButtonContent>
            </Button>
            <Button color="black" class="rounded-full">
                <ButtonContent>rounded-full</ButtonContent>
            </Button>
            <Button color="white" class="rounded-md ring-1 ring-inset">
                <ButtonContent>ring-1</ButtonContent>
            </Button>
            <Button color="white" class="rounded-md shadow-sm ring-1 ring-inset">
                <ButtonContent>shadow-sm</ButtonContent>
            </Button>
            <Button color="sky" class="rounded-md shadow-lg">
                <ButtonContent>colored shadow</ButtonContent>
            </Button>
        </DemoSection>

        <DemoSection
            title="Composition"
            description="Compose ButtonIcon, ButtonContent and tags in any order: the button handles the spacing. With only an icon, it is square."
        >
            <DemoItem label="icon + content">
                <Button color="white" class="rounded-md ring-1 ring-inset">
                    <ButtonIcon>
                        <iconify-icon icon="lucide:download"></iconify-icon>
                    </ButtonIcon>
                    <ButtonContent>Download</ButtonContent>
                </Button>
            </DemoItem>

            <DemoItem label="content + icon">
                <Button color="white" class="rounded-md ring-1 ring-inset">
                    <ButtonContent>Continue</ButtonContent>
                    <ButtonIcon>
                        <iconify-icon icon="lucide:arrow-right"></iconify-icon>
                    </ButtonIcon>
                </Button>
            </DemoItem>

            <DemoItem label="icon + content + icon">
                <Button color="white" class="rounded-md ring-1 ring-inset">
                    <ButtonIcon>
                        <iconify-icon icon="lucide:globe"></iconify-icon>
                    </ButtonIcon>
                    <ButtonContent>English</ButtonContent>
                    <ButtonIcon>
                        <iconify-icon icon="lucide:chevrons-up-down"></iconify-icon>
                    </ButtonIcon>
                </Button>
            </DemoItem>

            <DemoItem label="icon only">
                <Button color="white" class="rounded-md ring-1 ring-inset" aria-label="Edit">
                    <ButtonIcon>
                        <iconify-icon icon="lucide:pencil"></iconify-icon>
                    </ButtonIcon>
                </Button>
            </DemoItem>

            <DemoItem label="icon only, round">
                <Button color="black" class="rounded-full" aria-label="Add">
                    <ButtonIcon>
                        <iconify-icon icon="lucide:plus"></iconify-icon>
                    </ButtonIcon>
                </Button>
            </DemoItem>

            <DemoItem label="icon + content + tag">
                <Button color="white" class="rounded-md ring-1 ring-inset">
                    <ButtonIcon>
                        <iconify-icon icon="lucide:inbox"></iconify-icon>
                    </ButtonIcon>
                    <ButtonContent>Inbox</ButtonContent>
                    <Tag color="sky" variant="light" class="rounded-full">
                        <TagContent>12</TagContent>
                    </Tag>
                </Button>
            </DemoItem>

            <DemoItem label='content class="truncate"'>
                <Button color="white" class="w-44 rounded-md ring-1 ring-inset">
                    <ButtonIcon>
                        <iconify-icon icon="lucide:file"></iconify-icon>
                    </ButtonIcon>
                    <ButtonContent class="truncate">quarterly-report-2026.pdf</ButtonContent>
                    <ButtonIcon>
                        <iconify-icon icon="lucide:x"></iconify-icon>
                    </ButtonIcon>
                </Button>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Badge"
            description="Put ButtonBadge in the icon to pin it there, or in the button to pin it to the corner. It is hidden when the count is 0."
        >
            <DemoItem label="dot">
                <Button
                    color="white"
                    class="rounded-full ring-1 ring-inset"
                    aria-label="Notifications"
                >
                    <ButtonIcon>
                        <iconify-icon icon="lucide:bell"></iconify-icon>
                        <ButtonBadge :count="1" />
                    </ButtonIcon>
                </Button>
            </DemoItem>

            <DemoItem label="count on icon">
                <Button
                    color="white"
                    size="lg"
                    class="rounded-full ring-1 ring-inset"
                    aria-label="Cart"
                >
                    <ButtonIcon>
                        <iconify-icon icon="lucide:shopping-bag"></iconify-icon>
                        <ButtonBadge :count="4" />
                    </ButtonIcon>
                </Button>
            </DemoItem>

            <DemoItem label="count on the corner">
                <Button color="white" class="rounded-md ring-1 ring-inset">
                    <ButtonContent>Messages</ButtonContent>
                    <ButtonBadge :count="12" />
                </Button>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Disabled"
            description="The disabled prop: dimmed, not clickable, not-allowed cursor."
        >
            <Button color="black" disabled class="rounded-md">
                <ButtonContent>black</ButtonContent>
            </Button>
            <Button color="white" disabled class="rounded-md ring-1 ring-inset">
                <ButtonContent>white</ButtonContent>
            </Button>
            <Button color="sky" disabled class="rounded-md">
                <ButtonContent>sky</ButtonContent>
            </Button>
            <Button color="rose" variant="light" disabled class="rounded-md">
                <ButtonContent>rose (light)</ButtonContent>
            </Button>
        </DemoSection>

        <DemoSection
            title="Loading"
            description="The loading prop swaps the content for a spinner while keeping the width, and sets aria-busy."
        >
            <DemoItem label="loading">
                <Button color="black" class="rounded-md" loading>
                    <ButtonContent>Save changes</ButtonContent>
                </Button>
            </DemoItem>

            <DemoItem label="ButtonLoader">
                <Button color="white" class="rounded-md ring-1 ring-inset" loading>
                    <ButtonContent>Save changes</ButtonContent>
                    <ButtonLoader>Saving…</ButtonLoader>
                </Button>
            </DemoItem>

            <DemoItem label="click to toggle">
                <Button color="emerald" class="rounded-md" :loading="sending" @click="send">
                    <ButtonIcon>
                        <iconify-icon icon="lucide:send"></iconify-icon>
                    </ButtonIcon>
                    <ButtonContent>Send</ButtonContent>
                </Button>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Links and tags"
            description="Render any element with tag. Links keep the exact same styles."
        >
            <DemoItem label='tag="a"'>
                <Button
                    tag="a"
                    href="#links-and-tags"
                    color="white"
                    class="rounded-md ring-1 ring-inset"
                >
                    <ButtonContent>Read the docs</ButtonContent>
                    <ButtonIcon>
                        <iconify-icon icon="lucide:arrow-up-right"></iconify-icon>
                    </ButtonIcon>
                </Button>
            </DemoItem>

            <DemoItem label='download="invoice.txt"'>
                <Button
                    tag="a"
                    href="data:text/plain,Invoice"
                    download="invoice.txt"
                    color="white"
                    class="rounded-md ring-1 ring-inset"
                >
                    <ButtonIcon>
                        <iconify-icon icon="lucide:file-down"></iconify-icon>
                    </ButtonIcon>
                    <ButtonContent>Invoice</ButtonContent>
                </Button>
            </DemoItem>

            <DemoItem label='type="submit"'>
                <form @submit.prevent>
                    <Button type="submit" color="black" class="rounded-md">
                        <ButtonContent>Submit</ButtonContent>
                    </Button>
                </form>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Tooltip"
            description="Wrap the button in a Tooltip and bind its trigger props."
        >
            <Tooltip
                v-for="item in [
                    { icon: 'lucide:bold', label: 'Bold (⌘B)' },
                    { icon: 'lucide:italic', label: 'Italic (⌘I)' },
                    { icon: 'lucide:underline', label: 'Underline (⌘U)' },
                ]"
                :key="item.label"
            >
                <template #default="{ trigger }">
                    <Button
                        v-bind="trigger"
                        color="white"
                        class="rounded-md ring-1 ring-inset"
                        :aria-label="item.label"
                    >
                        <ButtonIcon>
                            <iconify-icon :icon="item.icon"></iconify-icon>
                        </ButtonIcon>
                    </Button>
                </template>
                <template #tooltip>{{ item.label }}</template>
            </Tooltip>
        </DemoSection>

        <DemoSection
            title="Toggle buttons"
            description='Use tag="label" and put a checkbox or radio inside: color-checked / variant-checked style the checked state. v-model goes on the input.'
        >
            <DemoItem :label="`checkbox: ${formats.join(', ') || 'none'}`">
                <div class="flex gap-2">
                    <Button
                        tag="label"
                        v-for="option in ['Bold', 'Italic', 'Underline']"
                        :key="option"
                        color="white"
                        color-checked="black"
                        class="rounded-md ring-1 ring-inset"
                    >
                        <input v-model="formats" type="checkbox" :value="option" />
                        <ButtonContent>{{ option }}</ButtonContent>
                    </Button>
                </div>
            </DemoItem>

            <DemoItem :label="`radio: ${size}`">
                <div class="flex gap-2">
                    <Button
                        tag="label"
                        v-for="option in ['S', 'M', 'L', 'XL']"
                        :key="option"
                        color="white"
                        color-checked="black"
                        class="rounded-md ring-1 ring-inset"
                    >
                        <input v-model="size" type="radio" name="button-radio" :value="option" />
                        <ButtonContent>{{ option }}</ButtonContent>
                    </Button>
                </div>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Checked colors"
            description="Every color-checked in every variant-checked. Click to compare with the unchecked state. There is no light style for white and black: they fall back to solid."
        >
            <DemoMatrix v-slot="{ color, column: variant }" :colors="checkedColors">
                <Button
                    tag="label"
                    color="white"
                    :color-checked="color"
                    :variant-checked="variant"
                    class="rounded-md"
                >
                    <input type="checkbox" :value="`${color}-${variant}`" checked />
                    <ButtonContent>Button</ButtonContent>
                </Button>
            </DemoMatrix>
        </DemoSection>

        <DemoSection title="Segmented control" description="Radio buttons on a tinted track.">
            <DemoItem :label="period">
                <div class="flex rounded-lg bg-gray-100 p-1 *:rounded-md *:has-checked:shadow-sm">
                    <Button
                        tag="label"
                        v-for="option in ['Day', 'Week', 'Month', 'Year']"
                        :key="option"
                        color="transparent"
                        color-checked="white"
                        class="not-has-checked:text-gray-500 hover:text-gray-900"
                    >
                        <input v-model="period" type="radio" name="segment" :value="option" />
                        <ButtonContent>{{ option }}</ButtonContent>
                    </Button>
                </div>
            </DemoItem>

            <DemoItem :label="view">
                <div class="flex rounded-full bg-gray-100 p-1 *:rounded-full">
                    <Button
                        tag="label"
                        v-for="option in [
                            { icon: 'lucide:list', label: 'List' },
                            { icon: 'lucide:layout-grid', label: 'Grid' },
                        ]"
                        :key="option.label"
                        color="transparent"
                        color-checked="black"
                        size="sm"
                        :aria-label="option.label"
                    >
                        <input
                            v-model="view"
                            type="radio"
                            name="segment-view"
                            :value="option.label"
                        />
                        <ButtonIcon>
                            <iconify-icon :icon="option.icon"></iconify-icon>
                        </ButtonIcon>
                    </Button>
                </div>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Button group"
            description="Attach buttons by collapsing borders and radius."
        >
            <div class="flex -space-x-px *:first:rounded-l-md *:last:rounded-r-md">
                <Button color="white" class="ring-1 ring-inset">
                    <ButtonContent>Years</ButtonContent>
                </Button>
                <Button color="white" class="ring-1 ring-inset">
                    <ButtonContent>Months</ButtonContent>
                </Button>
                <Button color="white" class="ring-1 ring-inset">
                    <ButtonContent>Days</ButtonContent>
                </Button>
            </div>

            <div class="flex -space-x-px *:first:rounded-l-md *:last:rounded-r-md">
                <Button color="black">
                    <ButtonContent>Merge pull request</ButtonContent>
                </Button>
                <Button
                    color="black"
                    class="border-l border-white/20"
                    aria-label="More merge options"
                >
                    <ButtonIcon>
                        <iconify-icon icon="lucide:chevron-down"></iconify-icon>
                    </ButtonIcon>
                </Button>
            </div>
        </DemoSection>

        <DemoSection
            title="File picker"
            description='With tag="label", a file input inside turns the button into an upload trigger.'
        >
            <DemoItem :label="files.length ? files.join(', ') : 'no file selected'">
                <Button tag="label" color="white" class="rounded-md ring-1 ring-inset">
                    <input type="file" name="upload" multiple @change="onFiles" />
                    <ButtonIcon>
                        <iconify-icon icon="lucide:upload"></iconify-icon>
                    </ButtonIcon>
                    <ButtonContent>Select files</ButtonContent>
                </Button>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Copy to clipboard"
            description="ButtonCopy copies its value and exposes copied to its default and tooltip slots for 2 seconds. Put two icons in ButtonCopyIcon to swap them with an animation."
        >
            <ButtonCopy
                copy="composer require elegantly/blade-kit"
                color="white"
                class="rounded-md ring-1 ring-inset"
            >
                <template #default>
                    <ButtonCopyIcon>
                        <iconify-icon icon="lucide:clipboard"></iconify-icon>
                        <iconify-icon icon="lucide:check"></iconify-icon>
                    </ButtonCopyIcon>
                    <ButtonContent>Copy install command</ButtonContent>
                </template>
                <template #tooltip="{ copied }">{{ copied ? "Copied!" : "Copy" }}</template>
            </ButtonCopy>

            <ButtonCopy
                copy="sk_test_1234"
                color="gray"
                size="sm"
                class="rounded-md"
                aria-label="Copy key"
            >
                <template #default>
                    <ButtonCopyIcon>
                        <iconify-icon icon="lucide:clipboard"></iconify-icon>
                        <iconify-icon icon="lucide:check"></iconify-icon>
                    </ButtonCopyIcon>
                </template>
                <template #tooltip="{ copied }">{{ copied ? "Copied!" : "Copy key" }}</template>
            </ButtonCopy>
        </DemoSection>

        <DemoSection
            title="Full width"
            description="Add w-full to stretch, then justify-center to center the content or ml-auto on the icon to push it to the right."
        >
            <div class="flex w-full max-w-sm flex-col gap-2">
                <Button color="black" class="w-full justify-center rounded-md">
                    <ButtonContent>Sign in</ButtonContent>
                </Button>
                <Button color="white" class="w-full justify-center rounded-md ring-1 ring-inset">
                    <ButtonIcon>
                        <iconify-icon icon="logos:google-icon"></iconify-icon>
                    </ButtonIcon>
                    <ButtonContent>Continue with Google</ButtonContent>
                </Button>
                <Button color="white" class="w-full rounded-md ring-1 ring-inset">
                    <ButtonContent>View all orders</ButtonContent>
                    <ButtonIcon class="ml-auto">
                        <iconify-icon icon="lucide:arrow-right"></iconify-icon>
                    </ButtonIcon>
                </Button>
            </div>
        </DemoSection>
    </DemoPage>
</template>
