<script setup lang="ts">
import { computed, ref } from "vue";
import type { Placement } from "@floating-ui/vue";
import {
    Button,
    ButtonContent,
    ButtonCopy,
    ButtonIcon,
    InputGroup,
    InputIcon,
    Popover,
    Textarea,
} from "@/vue/index";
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
    { icon: "lucide:user", label: "Profile" },
    { icon: "lucide:settings", label: "Settings" },
    { icon: "lucide:credit-card", label: "Billing" },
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
                        <ButtonContent>Open popover</ButtonContent>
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
                            <ButtonContent>{{ placement }}</ButtonContent>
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
                        <ButtonContent>offset {{ offset }}</ButtonContent>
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
                        <ButtonIcon>
                            <span
                                class="flex size-full items-center justify-center rounded-full bg-sky-500 text-[0.5rem] font-bold text-white"
                                >JC</span
                            >
                        </ButtonIcon>
                        <ButtonContent>Jane Cooper</ButtonContent>
                        <ButtonIcon>
                            <iconify-icon icon="lucide:chevron-down"></iconify-icon>
                        </ButtonIcon>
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
                            <ButtonIcon>
                                <iconify-icon :icon="item.icon"></iconify-icon>
                            </ButtonIcon>
                            <ButtonContent>{{ item.label }}</ButtonContent>
                        </Button>
                        <hr class="my-1 border-gray-200" />
                        <Button
                            size="sm"
                            color="transparent"
                            role="menuitem"
                            class="w-full rounded-md text-rose-600 hover:bg-rose-50"
                            @click="hide"
                        >
                            <ButtonIcon>
                                <iconify-icon icon="lucide:log-out"></iconify-icon>
                            </ButtonIcon>
                            <ButtonContent>Sign out</ButtonContent>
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
                    <Button v-bind="trigger" color="black" class="rounded-md" @click="toggle">
                        <ButtonIcon>
                            <iconify-icon icon="lucide:message-square"></iconify-icon>
                        </ButtonIcon>
                        <ButtonContent>Send feedback</ButtonContent>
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
                                <ButtonContent>Cancel</ButtonContent>
                            </Button>
                            <Button size="sm" type="submit" color="black" class="rounded-md">
                                <ButtonContent>Send</ButtonContent>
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
                        <iconify-icon icon="lucide:lightbulb" class="text-xl"></iconify-icon>
                    </span>
                </template>
                <template #popover>
                    <div class="rounded-md bg-gray-900 px-3 py-2 text-sm text-white shadow-lg">
                        Opened from outside.
                    </div>
                </template>
            </Popover>

            <Button color="white" class="rounded-md ring-1 ring-inset" @click="controlled = true">
                <ButtonContent>Open it from here</ButtonContent>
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
                        <ButtonContent class="truncate">
                            {{ values.length ? values.join(", ") : "Select options" }}
                        </ButtonContent>
                        <ButtonIcon>
                            <iconify-icon icon="lucide:chevrons-up-down"></iconify-icon>
                        </ButtonIcon>
                    </Button>
                </template>

                <template #popover>
                    <div
                        class="flex w-full flex-col rounded-lg border border-gray-200 bg-white shadow-lg"
                    >
                        <div class="border-b border-gray-200 p-1">
                            <InputGroup color="transparent" size="sm">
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
                                tag="label"
                                v-for="option in filteredOptions"
                                :key="option"
                                class="w-full rounded-md"
                                color="transparent"
                                color-checked="gray"
                                variant-checked="light"
                                size="sm"
                            >
                                <input v-model="values" type="checkbox" :value="option" />
                                <ButtonContent>{{ option }}</ButtonContent>
                                <ButtonIcon>
                                    <iconify-icon
                                        icon="lucide:check"
                                        :class="values.includes(option) ? 'visible' : 'invisible'"
                                    ></iconify-icon>
                                </ButtonIcon>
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
                        <ButtonContent
                            >:animation="{{
                                animation === false ? "false" : `'${animation}'`
                            }}"</ButtonContent
                        >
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
                        <ButtonContent>Share</ButtonContent>
                        <ButtonIcon>
                            <iconify-icon icon="lucide:share-2"></iconify-icon>
                        </ButtonIcon>
                    </Button>
                </template>
                <template #popover>
                    <div
                        class="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-3 shadow-lg"
                    >
                        <p class="font-semibold">Share this page</p>
                        <InputGroup color="gray" size="sm" class="rounded-md">
                            <input
                                type="text"
                                value="https://example.com/p/42"
                                readonly
                                aria-label="Link"
                            />
                            <ButtonCopy
                                copy="https://example.com/p/42"
                                size="xs"
                                color="white"
                                class="rounded ring-1 ring-inset"
                            >
                                <template #default="{ copied }">
                                    <ButtonIcon>
                                        <iconify-icon
                                            :icon="copied ? 'lucide:check' : 'lucide:clipboard'"
                                        ></iconify-icon>
                                    </ButtonIcon>
                                    <ButtonContent>Copy</ButtonContent>
                                </template>
                                <template #tooltip="{ copied }">
                                    {{ copied ? "Copied!" : "Copy" }}
                                </template>
                            </ButtonCopy>
                        </InputGroup>
                    </div>
                </template>
            </Popover>
        </DemoSection>
    </DemoPage>
</template>
