<script setup lang="ts">
import {
    Alert,
    AlertContent,
    AlertIcon,
    Button,
    ButtonContent,
    ButtonIcon,
    Choice,
    ChoiceContent,
    ChoiceControl,
    ChoiceHelp,
    ChoiceItem,
    ChoiceLabel,
    Input,
    InputGroup,
    InputIcon,
    Radio,
    Select,
    Tag,
    TagContent,
    TagIcon,
    Textarea,
} from "@/vue/index";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

/** The height, in px, every component should have at each size. */
const sizes = { "2xs": 24, xs: 28, sm: 32, md: 36, lg: 40, xl: 44 };
</script>

<template>
    <DemoPage
        title="Sizes"
        description="Every component with a size, side by side. At the same size, they all have the same height."
        :tags="['Button', 'Tag', 'Input', 'InputGroup', 'Select', 'Textarea', 'Alert', 'Choice']"
    >
        <DemoSection
            title="Same height"
            description="The blue band is the expected height: a component that is too tall or too short doesn't line up with it."
        >
            <div class="flex w-full flex-col gap-6 overflow-x-auto">
                <div v-for="(height, size) in sizes" :key="size" class="flex items-center gap-4">
                    <span class="w-20 shrink-0 font-mono text-xs text-gray-500">
                        {{ size }} · {{ height }}px
                    </span>

                    <!-- items-start, or the row would stretch the components to the same height -->
                    <div
                        class="flex grow items-start gap-2 bg-sky-200"
                        :style="{ height: `${height}px` }"
                    >
                        <Button :size="size">
                            <ButtonContent>Button</ButtonContent>
                        </Button>

                        <Button :size="size" aria-label="Add">
                            <ButtonIcon>
                                <iconify-icon icon="lucide:plus"></iconify-icon>
                            </ButtonIcon>
                        </Button>

                        <Tag :size="size" color="white">
                            <TagIcon>
                                <iconify-icon icon="lucide:tag"></iconify-icon>
                            </TagIcon>
                            <TagContent>Tag</TagContent>
                        </Tag>

                        <Input
                            :size="size"
                            class="w-24"
                            placeholder="Input"
                            :aria-label="`${size} input`"
                        />

                        <InputGroup :size="size" class="w-28">
                            <InputIcon>
                                <iconify-icon icon="lucide:search"></iconify-icon>
                            </InputIcon>
                            <input
                                type="text"
                                placeholder="Group"
                                :aria-label="`${size} input group`"
                            />
                        </InputGroup>

                        <Select :size="size" default-value="Select" :aria-label="`${size} select`">
                            <option>Select</option>
                        </Select>

                        <Textarea
                            :size="size"
                            color="white"
                            class="w-24 resize-none"
                            placeholder="Textarea"
                            :aria-label="`${size} textarea`"
                        />

                        <Alert :size="size" color="white">
                            <AlertIcon>
                                <iconify-icon icon="lucide:info"></iconify-icon>
                            </AlertIcon>
                            <AlertContent>Alert</AlertContent>
                        </Alert>

                        <Choice :size="size" class="shrink-0 bg-white">
                            <ChoiceItem>
                                <ChoiceControl>
                                    <Radio :name="`vue-size-choice-${size}`" default-checked />
                                    <ChoiceContent>
                                        <ChoiceLabel>Choice</ChoiceLabel>
                                        <ChoiceHelp>Help</ChoiceHelp>
                                    </ChoiceContent>
                                </ChoiceControl>
                            </ChoiceItem>
                        </Choice>
                    </div>
                </div>
            </div>
        </DemoSection>
    </DemoPage>
</template>
