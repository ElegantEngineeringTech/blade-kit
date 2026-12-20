<script setup lang="ts">
import { ref } from "vue";
import { Button, Textarea, Tooltip } from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const colors = [
    { color: "white", variant: "solid" },
    { color: "gray", variant: "solid" },
    { color: "gray", variant: "light" },
    { color: "black", variant: "solid" },
    { color: "sky", variant: "light" },
    { color: "amber", variant: "light" },
    { color: "white", variant: "elevated" },
    { color: "gray", variant: "elevated" },
    { color: "black", variant: "elevated" },
];
const sizes = ["xs", "sm", "base", "lg", "xl"];

const bio = ref("I build things with Laravel and Vue.");
const maxLength = 120;

const comment = ref("");
const comments = ref<string[]>([]);

function submit() {
    if (comment.value.trim()) {
        comments.value.push(comment.value.trim());
        comment.value = "";
    }
}

const toolbar = [
    { icon: "lucide:paperclip", label: "Attach" },
    { icon: "lucide:smile", label: "Emoji" },
    { icon: "lucide:at-sign", label: "Mention" },
];
</script>

<template>
    <DemoPage
        title="Textarea"
        description="A multi-line input with v-model. One row by default, with optional auto-sizing (field-sizing: content, with a JS fallback). Password managers are told to ignore it."
        :tags="['Textarea']"
    >
        <DemoSection title="Rows" description="rows defaults to 1.">
            <DemoItem v-for="rows in [1, 3, 5]" :key="rows" :label="`:rows=&quot;${rows}&quot;`">
                <Textarea
                    color="white"
                    :rows="rows"
                    class="w-56 rounded-md ring-1 ring-inset"
                    placeholder="Write something…"
                    :aria-label="`${rows} rows`"
                />
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Auto-sized"
            description="Grows with its content. rows has no effect here, so bound the height with min-h-* and max-h-*."
        >
            <DemoItem label="autosized">
                <Textarea
                    color="white"
                    autosized
                    class="w-64 rounded-md ring-1 ring-inset"
                    placeholder="Type several lines…"
                    aria-label="Autosized"
                />
            </DemoItem>

            <DemoItem label="autosized + min-h-20 max-h-40">
                <Textarea
                    color="white"
                    autosized
                    class="max-h-40 min-h-20 w-64 rounded-md ring-1 ring-inset"
                    model-value="Line one&#10;Line two&#10;Line three"
                    aria-label="Autosized with max height"
                />
            </DemoItem>
        </DemoSection>

        <DemoSection title="v-model" description="Textarea supports v-model out of the box.">
            <DemoItem :label="`${bio.length} / ${maxLength}`">
                <Textarea
                    v-model="bio"
                    color="white"
                    autosized
                    :maxlength="maxLength"
                    class="min-h-16 w-80 rounded-md ring-1 ring-inset"
                    aria-label="Bio"
                />
            </DemoItem>
        </DemoSection>

        <DemoSection title="Colors">
            <DemoItem
                v-for="item in colors"
                :key="`${item.color}-${item.variant}`"
                :label="item.variant !== 'solid' ? `${item.color} (${item.variant})` : item.color"
            >
                <Textarea
                    :color="item.color"
                    :variant="item.variant"
                    :rows="2"
                    class="w-44 rounded-md ring-1 ring-inset"
                    placeholder="Placeholder"
                    :aria-label="`${item.color} ${item.variant} textarea`"
                />
            </DemoItem>
        </DemoSection>

        <DemoSection title="Sizes">
            <DemoItem v-for="size in sizes" :key="size" :label="size">
                <Textarea
                    :size="size"
                    color="white"
                    :rows="2"
                    class="w-40 rounded-md ring-1 ring-inset"
                    placeholder="Placeholder"
                    :aria-label="`${size} textarea`"
                />
            </DemoItem>
        </DemoSection>

        <DemoSection title="States">
            <DemoItem label="disabled">
                <Textarea
                    color="white"
                    :rows="2"
                    disabled
                    model-value="Disabled"
                    class="w-48 rounded-md ring-1 ring-inset disabled:opacity-50"
                    aria-label="Disabled"
                />
            </DemoItem>

            <DemoItem label="readonly">
                <Textarea
                    color="gray"
                    :rows="2"
                    readonly
                    model-value="Read only"
                    class="w-48 rounded-md ring-1 ring-inset"
                    aria-label="Read only"
                />
            </DemoItem>

            <DemoItem label="resize-none">
                <Textarea
                    color="white"
                    :rows="2"
                    class="w-48 resize-none rounded-md ring-1 ring-inset"
                    placeholder="No resize handle"
                    aria-label="Not resizable"
                />
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Comment box"
            description="A transparent auto-sized textarea inside a custom frame with a toolbar."
        >
            <div class="flex w-full max-w-lg flex-col gap-3">
                <ul v-if="comments.length" class="flex flex-col gap-2 text-sm">
                    <li
                        v-for="(item, i) in comments"
                        :key="i"
                        class="rounded-lg bg-gray-100 px-3 py-2 whitespace-pre-line"
                    >
                        {{ item }}
                    </li>
                </ul>

                <form
                    class="w-full rounded-lg bg-white ring-1 ring-gray-200 focus-within:ring-gray-400"
                    @submit.prevent="submit"
                >
                    <Textarea
                        v-model="comment"
                        color="transparent"
                        autosized
                        class="max-h-60 min-h-16 w-full resize-none outline-none"
                        placeholder="Add a comment…"
                        aria-label="Comment"
                    />

                    <div class="flex items-center justify-between gap-2 p-2">
                        <div class="flex gap-1">
                            <Tooltip v-for="item in toolbar" :key="item.label">
                                <template #default="{ trigger }">
                                    <Button
                                        v-bind="trigger"
                                        size="sm"
                                        color="transparent"
                                        class="rounded-full text-gray-500 hover:bg-gray-100"
                                        :aria-label="item.label"
                                    >
                                        <template #icon>
                                            <iconify-icon :icon="item.icon"></iconify-icon>
                                        </template>
                                    </Button>
                                </template>
                                <template #tooltip>{{ item.label }}</template>
                            </Tooltip>
                        </div>

                        <Button
                            type="submit"
                            size="sm"
                            color="black"
                            class="rounded-md"
                            :disabled="!comment.trim()"
                        >
                            Comment
                        </Button>
                    </div>
                </form>
            </div>
        </DemoSection>
    </DemoPage>
</template>
