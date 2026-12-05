import { useState } from "react";
import {
    Range,
    RangeContainer,
    RangeProgress,
    RangeTicks,
    RangeTooltip,
    RangeTooltipContainer,
} from "@/react/index";
import DemoItem from "../demo/DemoItem";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const colors = ["black", "emerald", "rose"];
const shapes = ["rounded-none", "rounded-full"];
const presets = [0, 25, 50, 100];

export default function RangePage() {
    const [basic, setBasic] = useState(30);
    const [volume, setVolume] = useState(40);
    const [budget, setBudget] = useState(250);

    return (
        <DemoPage
            title="Range"
            description="A native range input, controlled with value and onValueChange. Wrap it in RangeContainer to add a filled track, ticks and a value tooltip."
            tags={[
                "Range",
                "RangeContainer",
                "RangeProgress",
                "RangeTicks",
                "RangeTooltipContainer",
                "RangeTooltip",
            ]}
        >
            <DemoSection
                title="Basic"
                description="Just the input, with value and onValueChange. Its radius comes from the class you give it."
            >
                <DemoItem label={`value: ${basic}`}>
                    <Range
                        value={basic}
                        onValueChange={setBasic}
                        className="w-64 rounded-full"
                        aria-label="Basic range"
                    />
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Progress"
                description="RangeProgress fills the track up to the thumb. The container reads min, max and value from the Range inside it."
            >
                <RangeContainer className="w-64 rounded-full">
                    <Range defaultValue={60} className="w-full" aria-label="Range with progress" />
                    <RangeProgress />
                </RangeContainer>
            </DemoSection>

            <DemoSection
                title="Ticks"
                description="One tick per step. Pad the ticks by half the thumb width so they line up."
            >
                <RangeContainer className="w-64 rounded-full">
                    <Range
                        min={0}
                        max={10}
                        defaultValue={4}
                        className="mb-1 w-full"
                        aria-label="Range with ticks"
                    />
                    <RangeTicks className="px-2.5" />
                    <RangeProgress />
                </RangeContainer>
            </DemoSection>

            <DemoSection
                title="Tooltip"
                description="Shows the current value above the thumb."
                className="pt-14"
            >
                <RangeContainer className="w-64 rounded-full">
                    <Range
                        step={5}
                        defaultValue={25}
                        className="w-full"
                        aria-label="Range with tooltip"
                    />
                    <RangeTooltipContainer>
                        <RangeTooltip className="rounded" />
                    </RangeTooltipContainer>
                    <RangeProgress />
                </RangeContainer>
            </DemoSection>

            <DemoSection
                title="Custom tooltip"
                description="RangeTooltip's children can be a function of value. It stays inside the track, however wide it gets."
                className="pt-14"
            >
                <RangeContainer
                    value={budget}
                    onValueChange={setBudget}
                    className="w-64 rounded-full"
                >
                    <Range max={2000} step={50} className="w-full" aria-label="Budget" />
                    <RangeTooltipContainer>
                        <RangeTooltip className="rounded whitespace-nowrap">
                            {({ value }) => <>${Number(value).toLocaleString("en-US")} / month</>}
                        </RangeTooltip>
                    </RangeTooltipContainer>
                    <RangeProgress />
                </RangeContainer>
            </DemoSection>

            <DemoSection
                title="Negative values"
                description="min, max and step can be any number."
                className="pt-14"
            >
                <RangeContainer className="w-64 rounded-full">
                    <Range
                        min={-50}
                        max={50}
                        step={10}
                        defaultValue={0}
                        className="mb-1 w-full"
                        aria-label="Balance"
                    />
                    <RangeTicks className="px-2.5" />
                    <RangeTooltipContainer>
                        <RangeTooltip className="rounded" />
                    </RangeTooltipContainer>
                    <RangeProgress />
                </RangeContainer>
            </DemoSection>

            <DemoSection
                title="Colors"
                description="Set color on the container to tint the thumb, progress and tooltip."
                className="pt-14"
            >
                <div className="flex flex-wrap gap-12">
                    {colors.map((color, i) => (
                        <DemoItem key={color} label={color}>
                            <RangeContainer color={color} className="w-48 rounded-full">
                                <Range
                                    step={10}
                                    defaultValue={30 + i * 20}
                                    className="mb-1 w-full"
                                    aria-label={`${color} range`}
                                />
                                <RangeTicks className="px-2.5" />
                                <RangeTooltipContainer>
                                    <RangeTooltip className="rounded" />
                                </RangeTooltipContainer>
                                <RangeProgress />
                            </RangeContainer>
                        </DemoItem>
                    ))}
                </div>
            </DemoSection>

            <DemoSection
                title="Shapes"
                description="The track and progress inherit the container radius."
            >
                <div className="flex flex-wrap gap-12">
                    {shapes.map((shape) => (
                        <DemoItem key={shape} label={shape}>
                            <RangeContainer className={`w-48 ${shape}`}>
                                <Range
                                    defaultValue={50}
                                    className="w-full"
                                    aria-label={`${shape} range`}
                                />
                                <RangeProgress />
                            </RangeContainer>
                        </DemoItem>
                    ))}
                </div>
            </DemoSection>

            <DemoSection
                title="Bound to a value"
                description="value and onValueChange on the container sync it with outer state."
            >
                <div className="flex w-full max-w-sm items-center gap-4">
                    <iconify-icon icon="lucide:volume-2" className="text-xl text-gray-500" />
                    <RangeContainer
                        value={volume}
                        onValueChange={setVolume}
                        className="grow rounded-full"
                    >
                        <Range className="w-full" aria-label="Volume" />
                        <RangeProgress />
                    </RangeContainer>
                    <span className="w-10 text-right font-mono text-sm tabular-nums">
                        {volume}%
                    </span>
                </div>
                <div className="flex gap-2">
                    {presets.map((preset) => (
                        <button
                            key={preset}
                            type="button"
                            className="rounded-md px-2 py-1 font-mono text-xs ring-1 ring-gray-200 hover:bg-gray-100"
                            onClick={() => setVolume(preset)}
                        >
                            {preset}%
                        </button>
                    ))}
                </div>
            </DemoSection>

            <DemoSection title="Disabled" description="Native disabled. Add your own dimming.">
                <RangeContainer className="w-64 rounded-full opacity-50">
                    <Range
                        defaultValue={70}
                        disabled
                        className="w-full"
                        aria-label="Disabled range"
                    />
                    <RangeProgress />
                </RangeContainer>
            </DemoSection>
        </DemoPage>
    );
}
