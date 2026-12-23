<script setup lang="ts">
import { ref } from "vue";
import {
    Range,
    RangeInput,
    RangeProgress,
    RangeTicks,
    RangeTooltip,
    RangeTooltipContainer,
} from "@/vue/index";
import DemoItem from "../demo/DemoItem.vue";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const colors = ["black", "emerald", "rose"];

const basic = ref(30);
const volume = ref(40);
const budget = ref(250);
</script>

<template>
    <DemoPage
        title="Range"
        description="A native range input with v-model. Wrap it in Range to add a filled track, ticks and a value tooltip."
        :tags="[
            'Range',
            'RangeInput',
            'RangeProgress',
            'RangeTicks',
            'RangeTooltipContainer',
            'RangeTooltip',
        ]"
    >
        <DemoSection
            title="Basic"
            description="Just the RangeInput, with v-model. Its radius comes from the class you give it."
        >
            <DemoItem :label="`value: ${basic}`">
                <RangeInput v-model="basic" class="w-64 rounded-full" aria-label="Basic range" />
            </DemoItem>
        </DemoSection>

        <DemoSection
            title="Progress"
            description="RangeProgress fills the track up to the thumb. The container reads min, max and value from the RangeInput inside it."
        >
            <Range class="w-64 rounded-full">
                <RangeInput :model-value="60" class="w-full" aria-label="Range with progress" />
                <RangeProgress />
            </Range>
        </DemoSection>

        <DemoSection
            title="Ticks"
            description="One tick per step. Pad the ticks by half the thumb width so they line up."
        >
            <Range class="w-64 rounded-full">
                <RangeInput
                    :min="0"
                    :max="10"
                    :model-value="4"
                    class="mb-1 w-full"
                    aria-label="Range with ticks"
                />
                <RangeTicks class="px-2.5" />
                <RangeProgress />
            </Range>
        </DemoSection>

        <DemoSection
            title="Tooltip"
            description="Shows the current value above the thumb."
            class="pt-14"
        >
            <Range class="w-64 rounded-full">
                <RangeInput
                    :step="5"
                    :model-value="25"
                    class="w-full"
                    aria-label="Range with tooltip"
                />
                <RangeTooltipContainer>
                    <RangeTooltip class="rounded" />
                </RangeTooltipContainer>
                <RangeProgress />
            </Range>
        </DemoSection>

        <DemoSection
            title="Custom tooltip"
            description="RangeTooltip's slot receives value. It stays inside the track, however wide it gets."
            class="pt-14"
        >
            <Range v-model="budget" class="w-64 rounded-full">
                <RangeInput :max="2000" :step="50" class="w-full" aria-label="Budget" />
                <RangeTooltipContainer>
                    <RangeTooltip v-slot="{ value }" class="rounded whitespace-nowrap">
                        ${{ Number(value).toLocaleString("en-US") }} / month
                    </RangeTooltip>
                </RangeTooltipContainer>
                <RangeProgress />
            </Range>
        </DemoSection>

        <DemoSection
            title="Negative values"
            description="min, max and step can be any number."
            class="pt-14"
        >
            <Range class="w-64 rounded-full">
                <RangeInput
                    :min="-50"
                    :max="50"
                    :step="10"
                    :model-value="0"
                    class="mb-1 w-full"
                    aria-label="Balance"
                />
                <RangeTicks class="px-2.5" />
                <RangeTooltipContainer>
                    <RangeTooltip class="rounded" />
                </RangeTooltipContainer>
                <RangeProgress />
            </Range>
        </DemoSection>

        <DemoSection
            title="Colors"
            description="Set color on the container to tint the thumb, progress and tooltip."
            class="pt-14"
        >
            <div class="flex flex-wrap gap-12">
                <DemoItem v-for="(color, i) in colors" :key="color" :label="color">
                    <Range :color="color" class="w-48 rounded-full">
                        <RangeInput
                            :step="10"
                            :model-value="30 + i * 20"
                            class="mb-1 w-full"
                            :aria-label="`${color} range`"
                        />
                        <RangeTicks class="px-2.5" />
                        <RangeTooltipContainer>
                            <RangeTooltip class="rounded" />
                        </RangeTooltipContainer>
                        <RangeProgress />
                    </Range>
                </DemoItem>
            </div>
        </DemoSection>

        <DemoSection
            title="Shapes"
            description="The track and progress inherit the container radius."
        >
            <div class="flex flex-wrap gap-12">
                <DemoItem
                    v-for="shape in ['rounded-none', 'rounded-full']"
                    :key="shape"
                    :label="shape"
                >
                    <Range class="w-48" :class="shape">
                        <RangeInput
                            :model-value="50"
                            class="w-full"
                            :aria-label="`${shape} range`"
                        />
                        <RangeProgress />
                    </Range>
                </DemoItem>
            </div>
        </DemoSection>

        <DemoSection
            title="Bound to a value"
            description="v-model on the container syncs with outer state."
        >
            <div class="flex w-full max-w-sm items-center gap-4">
                <iconify-icon icon="lucide:volume-2" class="text-xl text-gray-500"></iconify-icon>
                <Range v-model="volume" class="grow rounded-full">
                    <RangeInput class="w-full" aria-label="Volume" />
                    <RangeProgress />
                </Range>
                <span class="w-10 text-right font-mono text-sm tabular-nums">{{ volume }}%</span>
            </div>
            <div class="flex gap-2">
                <button
                    v-for="preset in [0, 25, 50, 100]"
                    :key="preset"
                    type="button"
                    class="rounded-md px-2 py-1 font-mono text-xs ring-1 ring-gray-200 hover:bg-gray-100"
                    @click="volume = preset"
                >
                    {{ preset }}%
                </button>
            </div>
        </DemoSection>

        <DemoSection title="Disabled" description="Native disabled. Add your own dimming.">
            <Range class="w-64 rounded-full opacity-50">
                <RangeInput :model-value="70" disabled class="w-full" aria-label="Disabled range" />
                <RangeProgress />
            </Range>
        </DemoSection>
    </DemoPage>
</template>
