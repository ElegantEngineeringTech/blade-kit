<script setup lang="ts">
import { ref } from "vue";
import { Button, ButtonCopy, Tooltip } from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const solid = ["black", "white", "gray", "sky", "emerald", "rose", "purple", "yellow", "amber"];
const light = ["gray", "sky", "emerald", "rose", "purple", "yellow", "amber"];
const sizes = ["2xs", "xs", "sm", "base", "lg", "xl"];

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
        description="Buttons, links, toggles and file pickers sharing one API. Radius and ring are left to you through utility classes."
        :tags="['Button', 'ButtonCopy']"
    >
        <DemoSection
            title="Solid colors"
            description="The color prop sets background, text, ring, outline, border and hover colors."
        >
            <Button
                v-for="color in solid"
                :key="color"
                :color="color"
                class="rounded-md ring-1 ring-inset"
            >
                {{ color }}
            </Button>
        </DemoSection>

        <DemoSection title="Light colors" description="Tinted variants, for secondary actions.">
            <Button
                v-for="color in light"
                :key="color"
                :color="color"
                variant="light"
                class="rounded-md ring-1 ring-inset"
            >
                {{ color }}
            </Button>
            <Button color="transparent" class="rounded-md hover:bg-gray-100">transparent</Button>
        </DemoSection>

        <DemoSection
            title="Elevated colors"
            description="Tactile depth variant with a lit top edge, tinted shadow, and press feedback."
        >
            <Button
                v-for="color in solid"
                :key="color"
                :color="color"
                variant="elevated"
                class="rounded-md ring-1 ring-inset"
            >
                {{ color }}
            </Button>
        </DemoSection>

        <DemoSection title="Sizes" description="Controls padding, font size and icon size.">
            <DemoItem v-for="s in sizes" :key="s" :label="s">
                <Button :size="s" color="white" class="rounded-md ring-1 ring-inset">
                    <template #icon>
                        <iconify-icon icon="lucide:sparkles"></iconify-icon>
                    </template>
                    Button
                </Button>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Shapes"
            description="Shape is pure utility classes: radius, ring and shadow."
        >
            <Button color="black">rounded-none</Button>
            <Button color="black" class="rounded">rounded</Button>
            <Button color="black" class="rounded-lg">rounded-lg</Button>
            <Button color="black" class="rounded-full">rounded-full</Button>
            <Button color="white" class="rounded-md ring-1 ring-inset">ring-1</Button>
            <Button color="white" class="rounded-md shadow-sm ring-1 ring-inset">shadow-sm</Button>
            <Button color="sky" class="rounded-md shadow-lg">colored shadow</Button>
        </DemoSection>

        <DemoSection
            title="Icons"
            description="Use the icon and icon-right slots. Icons are offset by default so the button keeps optical balance."
        >
            <DemoItem label="#icon">
                <Button color="white" class="rounded-md ring-1 ring-inset">
                    <template #icon>
                        <iconify-icon icon="lucide:download"></iconify-icon>
                    </template>
                    Download
                </Button>
            </DemoItem>

            <DemoItem label="#icon-right">
                <Button color="white" class="rounded-md ring-1 ring-inset">
                    Continue
                    <template #icon-right>
                        <iconify-icon icon="lucide:arrow-right"></iconify-icon>
                    </template>
                </Button>
            </DemoItem>

            <DemoItem label="both">
                <Button color="white" class="rounded-md ring-1 ring-inset">
                    <template #icon>
                        <iconify-icon icon="lucide:globe"></iconify-icon>
                    </template>
                    English
                    <template #icon-right>
                        <iconify-icon icon="lucide:chevrons-up-down"></iconify-icon>
                    </template>
                </Button>
            </DemoItem>

            <DemoItem label="icon only">
                <Button color="white" class="rounded-md ring-1 ring-inset" aria-label="Edit">
                    <template #icon>
                        <iconify-icon icon="lucide:pencil"></iconify-icon>
                    </template>
                </Button>
            </DemoItem>

            <DemoItem label="icon only, round">
                <Button color="black" class="rounded-full" aria-label="Add">
                    <template #icon>
                        <iconify-icon icon="lucide:plus"></iconify-icon>
                    </template>
                </Button>
            </DemoItem>

            <DemoItem label=':offset="false"'>
                <Button color="white" :offset="false" class="gap-1 rounded-md ring-1 ring-inset">
                    <template #icon>
                        <iconify-icon icon="lucide:download"></iconify-icon>
                    </template>
                    Download
                </Button>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Badge"
            description="The badge prop renders a Badge on the icon, or on the label when there is no icon."
        >
            <DemoItem label="dot">
                <Button
                    color="white"
                    class="rounded-full ring-1 ring-inset"
                    :badge="1"
                    aria-label="Notifications"
                >
                    <template #icon>
                        <iconify-icon icon="lucide:bell"></iconify-icon>
                    </template>
                </Button>
            </DemoItem>

            <DemoItem label="count on icon">
                <Button
                    color="white"
                    size="lg"
                    class="rounded-full ring-1 ring-inset"
                    :badge="4"
                    aria-label="Cart"
                >
                    <template #icon>
                        <iconify-icon icon="lucide:shopping-bag"></iconify-icon>
                    </template>
                </Button>
            </DemoItem>

            <DemoItem label="count on label">
                <Button color="white" class="rounded-md ring-1 ring-inset" :badge="12">
                    <span class="pr-4">Messages</span>
                </Button>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Disabled"
            description="The disabled prop: dimmed, not clickable, not-allowed cursor."
        >
            <Button color="black" disabled class="rounded-md ring-1 ring-inset">black</Button>
            <Button color="white" disabled class="rounded-md ring-1 ring-inset">white</Button>
            <Button color="sky" disabled class="rounded-md ring-1 ring-inset">sky</Button>
            <Button color="rose" variant="light" disabled class="rounded-md ring-1 ring-inset">
                rose (light)
            </Button>
        </DemoSection>

        <DemoSection
            title="Loading"
            description="The loading prop swaps the content for a spinner while keeping the width, and sets aria-busy."
        >
            <DemoItem label="loading">
                <Button color="black" class="rounded-md ring-1 ring-inset" loading>
                    Save changes
                </Button>
            </DemoItem>

            <DemoItem label="#loader slot">
                <Button color="white" class="rounded-md ring-1 ring-inset" loading>
                    Save changes
                    <template #loader>Saving…</template>
                </Button>
            </DemoItem>

            <DemoItem label="click to toggle">
                <Button
                    color="emerald"
                    class="rounded-md ring-1 ring-inset"
                    :loading="sending"
                    @click="send"
                >
                    <template #icon>
                        <iconify-icon icon="lucide:send"></iconify-icon>
                    </template>
                    Send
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
                    Read the docs
                    <template #icon-right>
                        <iconify-icon icon="lucide:arrow-up-right"></iconify-icon>
                    </template>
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
                    <template #icon>
                        <iconify-icon icon="lucide:file-down"></iconify-icon>
                    </template>
                    Invoice
                </Button>
            </DemoItem>

            <DemoItem label='type="submit"'>
                <form @submit.prevent>
                    <Button type="submit" color="black" class="rounded-md ring-1 ring-inset">
                        Submit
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
                        <template #icon>
                            <iconify-icon :icon="item.icon"></iconify-icon>
                        </template>
                    </Button>
                </template>
                <template #tooltip>{{ item.label }}</template>
            </Tooltip>
        </DemoSection>

        <DemoSection
            title="Toggle buttons"
            description="Put a checkbox or radio in the input slot: the button becomes a label and color-checked / variant-checked style the checked state. v-model goes on the input."
        >
            <DemoItem :label="`checkbox: ${formats.join(', ') || 'none'}`">
                <div class="flex gap-2">
                    <Button
                        v-for="option in ['Bold', 'Italic', 'Underline']"
                        :key="option"
                        color="white"
                        color-checked="black"
                        class="rounded-md ring-1 ring-inset"
                    >
                        <template #input>
                            <input v-model="formats" type="checkbox" :value="option" />
                        </template>
                        {{ option }}
                    </Button>
                </div>
            </DemoItem>

            <DemoItem :label="`radio: ${size}`">
                <div class="flex gap-2">
                    <Button
                        v-for="option in ['S', 'M', 'L', 'XL']"
                        :key="option"
                        color="white"
                        color-checked="black"
                        class="rounded-md ring-1 ring-inset"
                    >
                        <template #input>
                            <input
                                v-model="size"
                                type="radio"
                                name="button-radio"
                                :value="option"
                            />
                        </template>
                        {{ option }}
                    </Button>
                </div>
            </DemoItem>

            <DemoItem label="color-checked">
                <div class="flex flex-wrap gap-2">
                    <Button
                        v-for="item in [
                            { color: 'sky', variant: 'solid' },
                            { color: 'emerald', variant: 'light' },
                            { color: 'rose', variant: 'solid' },
                            { color: 'purple', variant: 'light' },
                            { color: 'black', variant: 'elevated' },
                            { color: 'sky', variant: 'elevated' },
                        ]"
                        :key="`${item.color}-${item.variant}`"
                        color="white"
                        :color-checked="item.color"
                        :variant-checked="item.variant"
                        class="rounded-md ring-1 ring-inset"
                    >
                        <template #input>
                            <input
                                type="checkbox"
                                :value="`${item.color}-${item.variant}`"
                                checked
                            />
                        </template>
                        {{
                            item.variant !== "solid"
                                ? `${item.color} (${item.variant})`
                                : item.color
                        }}
                    </Button>
                </div>
            </DemoItem>
        </DemoSection>

        <DemoSection title="Segmented control" description="Radio buttons on a tinted track.">
            <DemoItem :label="period">
                <div class="flex rounded-lg bg-gray-100 p-1 *:rounded-md *:has-checked:shadow-sm">
                    <Button
                        v-for="option in ['Day', 'Week', 'Month', 'Year']"
                        :key="option"
                        color="transparent"
                        color-checked="white"
                        class="not-has-checked:text-gray-500 hover:text-gray-900"
                    >
                        <template #input>
                            <input v-model="period" type="radio" name="segment" :value="option" />
                        </template>
                        {{ option }}
                    </Button>
                </div>
            </DemoItem>

            <DemoItem :label="view">
                <div class="flex rounded-full bg-gray-100 p-1 *:rounded-full">
                    <Button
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
                        <template #input>
                            <input
                                v-model="view"
                                type="radio"
                                name="segment-view"
                                :value="option.label"
                            />
                        </template>
                        <template #icon>
                            <iconify-icon :icon="option.icon"></iconify-icon>
                        </template>
                    </Button>
                </div>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Button group"
            description="Attach buttons by collapsing borders and radius."
        >
            <div class="flex -space-x-px *:first:rounded-l-md *:last:rounded-r-md">
                <Button color="white" class="ring-1 ring-inset">Years</Button>
                <Button color="white" class="ring-1 ring-inset">Months</Button>
                <Button color="white" class="ring-1 ring-inset">Days</Button>
            </div>

            <div class="flex -space-x-px *:first:rounded-l-md *:last:rounded-r-md">
                <Button color="black">Merge pull request</Button>
                <Button
                    color="black"
                    class="border-l border-white/20"
                    aria-label="More merge options"
                >
                    <template #icon>
                        <iconify-icon icon="lucide:chevron-down"></iconify-icon>
                    </template>
                </Button>
            </div>
        </DemoSection>

        <DemoSection
            title="File picker"
            description="A file input in the input slot turns the button into an upload trigger."
        >
            <DemoItem :label="files.length ? files.join(', ') : 'no file selected'">
                <Button color="white" class="rounded-md ring-1 ring-inset">
                    <template #input>
                        <input type="file" name="upload" multiple @change="onFiles" />
                    </template>
                    <template #icon>
                        <iconify-icon icon="lucide:upload"></iconify-icon>
                    </template>
                    Select files
                </Button>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Copy to clipboard"
            description="ButtonCopy copies its value and exposes copied to its icon and tooltip slots for 2 seconds."
        >
            <ButtonCopy
                copy="composer require elegantly/blade-kit"
                color="white"
                class="rounded-md ring-1 ring-inset"
            >
                <template #icon="{ copied }">
                    <iconify-icon
                        :icon="copied ? 'lucide:check' : 'lucide:clipboard'"
                    ></iconify-icon>
                </template>
                Copy install command
                <template #tooltip="{ copied }">{{ copied ? "Copied!" : "Copy" }}</template>
            </ButtonCopy>

            <ButtonCopy
                copy="sk_test_1234"
                color="gray"
                size="sm"
                class="rounded-md ring-1 ring-inset"
                aria-label="Copy key"
            >
                <template #icon="{ copied }">
                    <iconify-icon
                        :icon="copied ? 'lucide:check' : 'lucide:clipboard'"
                    ></iconify-icon>
                </template>
                <template #tooltip="{ copied }">{{ copied ? "Copied!" : "Copy key" }}</template>
            </ButtonCopy>
        </DemoSection>

        <DemoSection title="Full width" description="Add w-full and justify-center to stretch.">
            <div class="flex w-full max-w-sm flex-col gap-2">
                <Button color="black" class="w-full justify-center rounded-md ring-1 ring-inset">
                    Sign in
                </Button>
                <Button color="white" class="w-full justify-center rounded-md ring-1 ring-inset">
                    <template #icon>
                        <iconify-icon icon="logos:google-icon"></iconify-icon>
                    </template>
                    Continue with Google
                </Button>
            </div>
        </DemoSection>
    </DemoPage>
</template>
