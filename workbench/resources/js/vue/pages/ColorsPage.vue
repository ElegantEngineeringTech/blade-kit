<script setup lang="ts">
import {
    Alert,
    AlertContent,
    AlertIcon,
    Badge,
    Button,
    ButtonContent,
    Input,
    InputGroup,
    InputIcon,
    Range,
    RangeInput,
    RangeProgress,
    Select,
    Switch,
    Tag,
    TagContent,
    TagIcon,
    Textarea,
} from "@/vue/index";
import DemoMatrix from "../demo/DemoMatrix.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const variants = ["solid", "light", "elevated"];

const accentColors = [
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
</script>

<template>
    <DemoPage
        title="Colors"
        description="Every component with a color, side by side. With the same color and variant, they all match."
        :tags="[
            'Button',
            'Tag',
            'Input',
            'InputGroup',
            'Select',
            'Textarea',
            'Alert',
            'Badge',
            'Switch',
            'Range',
        ]"
    >
        <DemoSection
            title="Same color"
            class="gap-y-10"
            description="The components touch, so a different background shows as a seam. The second button is a white one with color-checked. When elevated, text fields have no gradient, on purpose."
        >
            <DemoMatrix
                v-for="name in variants"
                :key="name"
                v-slot="{ color, column: variant }"
                :columns="[name]"
            >
                <div class="flex">
                    <Button :color="color" :variant="variant">
                        <ButtonContent>Button</ButtonContent>
                    </Button>

                    <Button
                        tag="label"
                        color="white"
                        :color-checked="color"
                        :variant-checked="variant"
                    >
                        <input type="checkbox" :value="`${color}-${variant}`" checked />
                        <ButtonContent>Checked</ButtonContent>
                    </Button>

                    <Tag :color="color" :variant="variant" size="md">
                        <TagIcon>
                            <iconify-icon icon="lucide:tag"></iconify-icon>
                        </TagIcon>
                        <TagContent>Tag</TagContent>
                    </Tag>

                    <Input
                        :color="color"
                        :variant="variant"
                        class="w-20"
                        placeholder="Input"
                        :aria-label="`${color} ${variant} input`"
                    />

                    <InputGroup :color="color" :variant="variant" class="w-28">
                        <InputIcon>
                            <iconify-icon icon="lucide:search"></iconify-icon>
                        </InputIcon>
                        <input
                            type="text"
                            placeholder="Group"
                            :aria-label="`${color} ${variant} input group`"
                        />
                    </InputGroup>

                    <Select
                        :color="color"
                        :variant="variant"
                        default-value="Select"
                        :aria-label="`${color} ${variant} select`"
                    >
                        <option>Select</option>
                    </Select>

                    <Textarea
                        :color="color"
                        :variant="variant"
                        class="w-24 resize-none"
                        placeholder="Textarea"
                        :aria-label="`${color} ${variant} textarea`"
                    />

                    <Alert :color="color" :variant="variant" size="md">
                        <AlertIcon>
                            <iconify-icon icon="lucide:info"></iconify-icon>
                        </AlertIcon>
                        <AlertContent>Alert</AlertContent>
                    </Alert>
                </div>

                <Badge :color="color" :variant="variant" :count="3" />
            </DemoMatrix>
        </DemoSection>

        <DemoSection
            title="Accent"
            description="Switch and range have no variant: they only use the strong shade of the color. For gray, it is darker than the solid background."
        >
            <DemoMatrix v-slot="{ color }" :colors="accentColors" :columns="['accent']">
                <Switch :color="color" default-checked :aria-label="`${color} switch`" />

                <Range :color="color" class="w-48 rounded-full">
                    <RangeInput :model-value="60" class="w-full" :aria-label="`${color} range`" />
                    <RangeProgress />
                </Range>
            </DemoMatrix>
        </DemoSection>
    </DemoPage>
</template>
