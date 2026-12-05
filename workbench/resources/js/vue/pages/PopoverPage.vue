<script setup lang="ts">
import { computed, ref } from "vue";
import type { Placement } from "@floating-ui/vue";
import { Button, ButtonCopy, InputGroup, InputIcon, Popover, Textarea } from "@/vue/index";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const placements: Placement[] = [
    "top-start",
    "top",
    "top-end",
    "left-start",
    "right-start",
    "left",
    "right",
    "left-end",
    "right-end",
    "bottom-start",
    "bottom",
    "bottom-end",
];

const controlled = ref(false);

const animations = ["default", false] as const;

const feedback = ref("");

const search = ref("");
const values = ref(["Option 2"]);
const options = Array.from({ length: 12 }, (_, i) => `Option ${i + 1}`);
const filteredOptions = computed(() => {
    const query = search.value.toLowerCase();
    return query ? options.filter((option) => option.toLowerCase().includes(query)) : options;
});

const menu = [
    { icon: "heroicons:user", label: "Profile" },
    { icon: "heroicons:cog-6-tooth", label: "Settings" },
    { icon: "heroicons:credit-card", label: "Billing" },
];
</script>

<template>
    <DemoPage
        title="Popover"
        description="Floating content positioned with floating-ui and teleported to the body. Closes on outside click and Escape, traps focus by default, and becomes a bottom sheet with a backdrop below the md breakpoint."
        :tags="['Popover']"
    >
        <DemoSection
            title="Basic"
            description="Bind the trigger slot prop on your button and call toggle, show or hide."
        >
            <Popover :trap="false" class="max-w-64">
                <template #default="{ trigger, toggle }">
                    <Button
                        v-bind="trigger"
                        color="white"
                        class="rounded-md ring-1 ring-inset"
                        @click="toggle"
                    >
                        Open popover
                    </Button>
                </template>
                <template #popover>
                    <div class="rounded-lg border border-gray-200 bg-white p-3 text-sm shadow-lg">
                        Popovers close when you click outside or press Escape.
                    </div>
                </template>
            </Popover>
        </DemoSection>

        <DemoSection
            title="Placement"
            description="Any floating-ui placement. It flips and shifts automatically when there is no room."
        >
            <div class="mx-auto grid grid-cols-2 gap-2 sm:grid-cols-3">
                <Popover
                    v-for="placement in placements"
                    :key="placement"
                    :placement="placement"
                    :trap="false"
                    :backdrop="false"
                >
                    <template #default="{ trigger, toggle }">
                        <Button
                            v-bind="trigger"
                            color="white"
                            size="sm"
                            class="w-full justify-center rounded-md font-mono ring-1 ring-inset"
                            @click="toggle"
                        >
                            {{ placement }}
                        </Button>
                    </template>
                    <template #popover>
                        <div
                            class="rounded-md bg-gray-900 px-2 py-1 font-mono text-xs text-white shadow-lg"
                        >
                            {{ placement }}
                        </div>
                    </template>
                </Popover>
            </div>
        </DemoSection>

        <DemoSection
            title="Offset"
            description="Distance in pixels between trigger and content. Defaults to 4. Also accepts floating-ui offset options."
        >
            <Popover
                v-for="offset in [0, 4, 16]"
                :key="offset"
                :offset="offset"
                :trap="false"
                :backdrop="false"
            >
                <template #default="{ trigger, toggle }">
                    <Button
                        v-bind="trigger"
                        color="white"
                        class="rounded-md ring-1 ring-inset"
                        @click="toggle"
                    >
                        offset {{ offset }}
                    </Button>
                </template>
                <template #popover>
                    <div
                        class="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-lg"
                    >
                        {{ offset }}px away
                    </div>
                </template>
            </Popover>
        </DemoSection>

        <DemoSection
            title="Dropdown menu"
            description='role="menu" sets aria-haspopup on the trigger. Items call hide from the popover slot.'
        >
            <Popover placement="bottom-start" role="menu" class="w-56">
                <template #default="{ trigger, toggle }">
                    <Button
                        v-bind="trigger"
                        color="white"
                        class="rounded-md ring-1 ring-inset"
                        @click="toggle"
                    >
                        <template #icon>
                            <span
                                class="flex size-full items-center justify-center rounded-full bg-sky-500 text-[0.5rem] font-bold text-white"
                                >JC</span
                            >
                        </template>
                        Jane Cooper
                        <template #icon-right>
                            <iconify-icon icon="heroicons:chevron-down"></iconify-icon>
                        </template>
                    </Button>
                </template>

                <template #popover="{ hide }">
                    <div
                        class="flex flex-col rounded-lg border border-gray-200 bg-white p-1 shadow-lg"
                    >
                        <p class="px-3 py-2 text-xs text-gray-500">jane@example.com</p>
                        <Button
                            v-for="item in menu"
                            :key="item.label"
                            size="sm"
                            color="transparent"
                            role="menuitem"
                            class="w-full rounded-md hover:bg-gray-100"
                            @click="hide"
                        >
                            <template #icon>
                                <iconify-icon :icon="item.icon"></iconify-icon>
                            </template>
                            {{ item.label }}
                        </Button>
                        <hr class="my-1 border-gray-200" />
                        <Button
                            size="sm"
                            color="transparent"
                            role="menuitem"
                            class="w-full rounded-md text-rose-600 hover:bg-rose-50"
                            @click="hide"
                        >
                            <template #icon>
                                <iconify-icon
                                    icon="heroicons:arrow-right-start-on-rectangle"
                                ></iconify-icon>
                            </template>
                            Sign out
                        </Button>
                    </div>
                </template>
            </Popover>
        </DemoSection>

        <DemoSection
            title="Focus trap"
            description='trap is on by default: Tab cycles inside the content and the first focusable element is focused on open. Pass :trap="false" to opt out.'
        >
            <Popover placement="bottom-start" class="w-72">
                <template #default="{ trigger, toggle }">
                    <Button
                        v-bind="trigger"
                        color="black"
                        class="rounded-md ring-1 ring-inset"
                        @click="toggle"
                    >
                        <template #icon>
                            <iconify-icon icon="heroicons:chat-bubble-left"></iconify-icon>
                        </template>
                        Send feedback
                    </Button>
                </template>

                <template #popover="{ hide }">
                    <form
                        class="flex flex-col gap-2 rounded-lg border border-gray-200 bg-white p-3 shadow-lg"
                        @submit.prevent="hide"
                    >
                        <label for="popover-feedback" class="font-bold">Your feedback</label>
                        <Textarea
                            id="popover-feedback"
                            v-model="feedback"
                            color="white"
                            :rows="3"
                            class="w-full rounded-md ring-1 ring-inset"
                            placeholder="What can we improve?"
                        />
                        <div class="flex justify-end gap-2">
                            <Button
                                size="sm"
                                color="white"
                                class="rounded-md ring-1 ring-inset"
                                @click="hide"
                            >
                                Cancel
                            </Button>
                            <Button size="sm" type="submit" color="black" class="rounded-md">
                                Send
                            </Button>
                        </div>
                    </form>
                </template>
            </Popover>
        </DemoSection>

        <DemoSection
            title="Controlled"
            description="v-model binds the open state, so anything can open or close the popover."
        >
            <Popover v-model="controlled" :trap="false" placement="right">
                <template #default="{ trigger }">
                    <span
                        v-bind="trigger"
                        class="flex size-10 items-center justify-center rounded-full bg-gray-100"
                    >
                        <iconify-icon icon="heroicons:light-bulb" class="text-xl"></iconify-icon>
                    </span>
                </template>
                <template #popover>
                    <div class="rounded-md bg-gray-900 px-3 py-2 text-sm text-white shadow-lg">
                        Opened from outside.
                    </div>
                </template>
            </Popover>

            <Button color="white" class="rounded-md ring-1 ring-inset" @click="controlled = true">
                Open it from here
            </Button>
            <span class="font-mono text-xs text-gray-500">open: {{ controlled }}</span>
        </DemoSection>

        <DemoSection
            title="Combobox"
            description="A searchable multi-select built from popover, input group and checkbox buttons."
        >
            <Popover placement="bottom-start" class="md:w-72">
                <template #default="{ trigger, toggle }">
                    <Button
                        v-bind="trigger"
                        class="w-56 justify-between rounded-md ring-1 ring-inset"
                        color="white"
                        @click="toggle"
                    >
                        <span class="block truncate">
                            {{ values.length ? values.join(", ") : "Select options" }}
                        </span>
                        <template #icon-right>
                            <iconify-icon icon="heroicons:chevron-up-down"></iconify-icon>
                        </template>
                    </Button>
                </template>

                <template #popover>
                    <div
                        class="flex w-full flex-col rounded-lg border border-gray-200 bg-white shadow-lg"
                    >
                        <div class="border-b border-gray-200 p-1">
                            <InputGroup color="transparent" size="sm" class="items-center">
                                <InputIcon>
                                    <iconify-icon icon="lucide:search"></iconify-icon>
                                </InputIcon>
                                <input
                                    v-model="search"
                                    type="text"
                                    placeholder="Search"
                                    aria-label="Search options"
                                />
                            </InputGroup>
                        </div>

                        <div class="flex max-h-56 flex-col gap-0.5 overflow-auto p-1">
                            <Button
                                v-for="option in filteredOptions"
                                :key="option"
                                class="w-full rounded-md"
                                color="transparent"
                                color-checked="gray-light"
                                size="sm"
                            >
                                <template #input>
                                    <input v-model="values" type="checkbox" :value="option" />
                                </template>
                                {{ option }}
                                <template #icon-right>
                                    <iconify-icon
                                        icon="lucide:check"
                                        :class="values.includes(option) ? 'visible' : 'invisible'"
                                    ></iconify-icon>
                                </template>
                            </Button>
                            <p
                                v-if="!filteredOptions.length"
                                class="px-3 py-2 text-sm text-gray-500"
                            >
                                No results
                            </p>
                        </div>
                    </div>
                </template>
            </Popover>
        </DemoSection>

        <DemoSection
            title="Animation"
            description='animation="default" scales in from the anchor side; false disables it.'
        >
            <Popover
                v-for="animation in animations"
                :key="String(animation)"
                :animation="animation"
                :trap="false"
                :backdrop="false"
            >
                <template #default="{ trigger, toggle }">
                    <Button
                        v-bind="trigger"
                        color="white"
                        class="rounded-md ring-1 ring-inset"
                        @click="toggle"
                    >
                        :animation="{{ animation === false ? "false" : `'${animation}'` }}"
                    </Button>
                </template>
                <template #popover>
                    <div
                        class="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-lg"
                    >
                        Animation: {{ animation }}
                    </div>
                </template>
            </Popover>
        </DemoSection>

        <DemoSection
            title="Mobile bottom sheet"
            description='Below the md breakpoint, content docks to the bottom of the screen and the backdrop dims the page. Pass :backdrop="false" to remove it. Resize the window to try it.'
        >
            <Popover :trap="false" class="md:w-72">
                <template #default="{ trigger, toggle }">
                    <Button
                        v-bind="trigger"
                        color="white"
                        class="rounded-md ring-1 ring-inset"
                        @click="toggle"
                    >
                        Share
                        <template #icon-right>
                            <iconify-icon icon="heroicons:share"></iconify-icon>
                        </template>
                    </Button>
                </template>
                <template #popover>
                    <div
                        class="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-3 shadow-lg"
                    >
                        <p class="font-semibold">Share this page</p>
                        <InputGroup
                            color="gray"
                            size="sm"
                            class="items-center rounded-md ring-1 ring-inset"
                        >
                            <input
                                type="text"
                                value="https://example.com/p/42"
                                readonly
                                aria-label="Link"
                            />
                            <template #end>
                                <ButtonCopy
                                    copy="https://example.com/p/42"
                                    size="xs"
                                    color="white"
                                    class="mr-1 rounded ring-1 ring-inset"
                                >
                                    <template #icon="{ copied }">
                                        <iconify-icon
                                            :icon="
                                                copied ? 'heroicons:check' : 'heroicons:clipboard'
                                            "
                                        ></iconify-icon>
                                    </template>
                                    Copy
                                    <template #tooltip="{ copied }">
                                        {{ copied ? "Copied!" : "Copy" }}
                                    </template>
                                </ButtonCopy>
                            </template>
                        </InputGroup>
                    </div>
                </template>
            </Popover>
        </DemoSection>
    </DemoPage>
</template>
