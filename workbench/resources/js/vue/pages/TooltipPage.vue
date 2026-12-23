<script setup lang="ts">
import { ref } from "vue";
import type { Placement } from "@floating-ui/vue";
import { Button, ButtonContent, ButtonIcon, Tag, TagContent, TagIcon, Tooltip } from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const placements: Placement[] = ["top", "right", "bottom", "left"];

const toolbar = [
    { icon: "lucide:bold", label: "Bold", shortcut: "⌘B" },
    { icon: "lucide:italic", label: "Italic", shortcut: "⌘I" },
    { icon: "lucide:underline", label: "Underline", shortcut: "⌘U" },
    { icon: "lucide:link", label: "Link", shortcut: "⌘K" },
];

const pinned = ref(false);
</script>

<template>
    <DemoPage
        title="Tooltip"
        description='A small label shown on hover and focus. Built on Popover with role="tooltip": no focus trap, no backdrop, and aria-describedby on the trigger while open.'
        :tags="['Tooltip']"
    >
        <DemoSection
            title="Basic"
            description="Bind the trigger slot prop on any element; it wires mouse and focus events."
        >
            <Tooltip>
                <template #default="{ trigger }">
                    <Button v-bind="trigger" color="white" class="rounded-md ring-1 ring-inset">
                        <ButtonContent>Hover or focus me</ButtonContent>
                    </Button>
                </template>
                <template #tooltip>Hello from the tooltip</template>
            </Tooltip>
        </DemoSection>

        <DemoSection title="Placement" description="top by default. Flips when there is no room.">
            <Tooltip v-for="placement in placements" :key="placement" :placement="placement">
                <template #default="{ trigger }">
                    <Button
                        v-bind="trigger"
                        color="white"
                        class="rounded-md font-mono ring-1 ring-inset"
                    >
                        <ButtonContent>{{ placement }}</ButtonContent>
                    </Button>
                </template>
                <template #tooltip>{{ placement }}</template>
            </Tooltip>
        </DemoSection>

        <DemoSection
            title="Toolbar"
            description="The usual home for tooltips: labelling icon-only buttons."
        >
            <div class="flex gap-1 rounded-lg bg-white p-1 shadow-sm ring-1 ring-gray-200">
                <Tooltip v-for="item in toolbar" :key="item.label">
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
                    <template #tooltip>
                        <span class="flex items-center gap-2">
                            {{ item.label }}
                            <span class="font-mono text-xs text-white/60">{{ item.shortcut }}</span>
                        </span>
                    </template>
                </Tooltip>
            </div>
        </DemoSection>

        <DemoSection
            title="On any element"
            description='Non-interactive triggers need tabindex="0" to be reachable with the keyboard.'
        >
            <DemoItem label="icon">
                <Tooltip>
                    <template #default="{ trigger }">
                        <span
                            v-bind="trigger"
                            tabindex="0"
                            class="inline-flex rounded-full text-xl text-gray-400 outline-offset-2 hover:text-gray-900"
                        >
                            <iconify-icon icon="lucide:info"></iconify-icon>
                        </span>
                    </template>
                    <template #tooltip>Prices include VAT.</template>
                </Tooltip>
            </DemoItem>

            <DemoItem label="tag">
                <Tooltip>
                    <template #default="{ trigger }">
                        <Tag
                            v-bind="trigger"
                            tabindex="0"
                            color="amber"
                            variant="light"
                            class="rounded-md"
                        >
                            <TagIcon>
                                <iconify-icon icon="lucide:clock"></iconify-icon>
                            </TagIcon>
                            <TagContent>Pending</TagContent>
                        </Tag>
                    </template>
                    <template #tooltip>Waiting for review since 2 days</template>
                </Tooltip>
            </DemoItem>

            <DemoItem label="text">
                <p class="text-sm">
                    Your plan renews on
                    <Tooltip>
                        <template #default="{ trigger }">
                            <span
                                v-bind="trigger"
                                tabindex="0"
                                class="underline decoration-dotted underline-offset-4"
                                >June 30</span
                            >
                        </template>
                        <template #tooltip>Monday, June 30, 2027 at 00:00 UTC</template>
                    </Tooltip>
                    .
                </p>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Long content"
            description="Constrain the width with a class on the tooltip content."
        >
            <Tooltip>
                <template #default="{ trigger }">
                    <Button v-bind="trigger" color="white" class="rounded-md ring-1 ring-inset">
                        <ButtonContent>What is this?</ButtonContent>
                    </Button>
                </template>
                <template #tooltip>
                    <span class="block max-w-56 text-left">
                        Workspaces group projects, members and billing. You can switch between them
                        at any time.
                    </span>
                </template>
            </Tooltip>
        </DemoSection>

        <DemoSection
            title="Controlled"
            description="v-model exposes the open state, to pin a tooltip or open it from code."
        >
            <Tooltip v-model="pinned" placement="right">
                <template #default="{ trigger }">
                    <Button v-bind="trigger" color="white" class="rounded-md ring-1 ring-inset">
                        <ButtonContent>Target</ButtonContent>
                    </Button>
                </template>
                <template #tooltip>I can be opened from anywhere</template>
            </Tooltip>

            <Button color="black" class="rounded-md" @click="pinned = !pinned">
                <ButtonContent>{{ pinned ? "Hide" : "Show" }} tooltip</ButtonContent>
            </Button>
        </DemoSection>
    </DemoPage>
</template>
