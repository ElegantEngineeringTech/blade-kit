<script setup lang="ts">
import { ref } from "vue";
import { Badge, Button, ButtonBadge, ButtonContent, ButtonIcon } from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoMatrix from "../demo/DemoMatrix.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const unread = ref(3);
</script>

<template>
    <DemoPage
        title="Badge"
        description="A counter or dot for notifications. Counts of 0 or 1 render a dot, larger counts are capped at max. rose by default."
        :tags="['Badge']"
    >
        <DemoSection title="Dot" description="count 0 or 1 renders a dot.">
            <DemoItem label="count 0">
                <Badge />
            </DemoItem>
            <DemoItem label="count 1">
                <Badge :count="1" />
            </DemoItem>
        </DemoSection>

        <DemoSection title="Counts">
            <DemoItem
                v-for="count in [2, 9, 42, 99, 100, 1500]"
                :key="count"
                :label="`count ${count}`"
            >
                <Badge :count="count" />
            </DemoItem>
        </DemoSection>

        <DemoSection title="Max" description="Above max, the badge shows max+.">
            <DemoItem label="count 12, max 9">
                <Badge :count="12" :max="9" />
            </DemoItem>
            <DemoItem label="count 120, max 99">
                <Badge :count="120" />
            </DemoItem>
            <DemoItem label="count 1200, max 999">
                <Badge :count="1200" :max="999" />
            </DemoItem>
        </DemoSection>

        <DemoSection title="Negative counts">
            <DemoItem label="count -3">
                <Badge :count="-3" />
            </DemoItem>
            <DemoItem label="count -150">
                <Badge :count="-150" />
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Colors"
            description="Every color in every variant, as a dot and as a count. There is no light style for white, black, glass and transparent: they fall back to solid."
        >
            <DemoMatrix v-slot="{ color, column: variant }">
                <Badge :color="color" :variant="variant" />
                <Badge :count="5" :color="color" :variant="variant" />
                <Badge :count="100" :color="color" :variant="variant" />
            </DemoMatrix>
        </DemoSection>

        <DemoSection
            title="Accessible label"
            description="label adds screen-reader text and hides the visual number from assistive tech."
        >
            <DemoItem label="label: 3 unread messages">
                <Badge :count="3" label="3 unread messages" />
            </DemoItem>
            <DemoItem label="dot + label: New">
                <Badge label="New" />
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Reactive count"
            description="count is a regular prop. It switches between dot and number as it changes."
        >
            <DemoItem :label="`count ${unread}`">
                <div class="flex items-center gap-3">
                    <Button
                        size="sm"
                        color="white"
                        class="rounded-md ring-1 ring-inset"
                        aria-label="Decrease"
                        @click="unread--"
                    >
                        <ButtonIcon>
                            <iconify-icon icon="lucide:minus"></iconify-icon>
                        </ButtonIcon>
                    </Button>
                    <Badge :count="unread" :max="9" />
                    <Button
                        size="sm"
                        color="white"
                        class="rounded-md ring-1 ring-inset"
                        aria-label="Increase"
                        @click="unread++"
                    >
                        <ButtonIcon>
                            <iconify-icon icon="lucide:plus"></iconify-icon>
                        </ButtonIcon>
                    </Button>
                </div>
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="On buttons"
            description="Inside a button, use ButtonBadge: it positions itself. See the Button page for more."
        >
            <DemoItem label="icon, dot">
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

            <DemoItem label="icon, count">
                <Button
                    color="white"
                    size="xl"
                    class="rounded-full ring-1 ring-inset"
                    aria-label="Messages"
                >
                    <ButtonIcon>
                        <iconify-icon icon="lucide:messages-square"></iconify-icon>
                        <ButtonBadge :count="8" />
                    </ButtonIcon>
                </Button>
            </DemoItem>

            <DemoItem label="label, count">
                <Button color="white" class="rounded-md ring-1 ring-inset">
                    <ButtonContent>Inbox</ButtonContent>
                    <ButtonBadge :count="24" />
                </Button>
            </DemoItem>
        </DemoSection>

        <DemoSection title="Positioned" description="Anywhere else, position it yourself.">
            <div class="relative">
                <span
                    class="flex size-12 items-center justify-center rounded-full bg-sky-500 font-bold text-white"
                >
                    JD
                </span>
                <Badge color="emerald" class="absolute right-0 bottom-0" label="Online" />
            </div>

            <div class="relative">
                <span class="flex size-12 items-center justify-center rounded-lg bg-gray-200">
                    <iconify-icon icon="lucide:shopping-cart" class="text-2xl"></iconify-icon>
                </span>
                <Badge
                    :count="3"
                    color="black"
                    class="absolute -top-2 -right-2"
                    label="3 items in cart"
                />
            </div>
        </DemoSection>
    </DemoPage>
</template>
