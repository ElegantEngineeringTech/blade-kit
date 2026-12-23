import { useState } from "react";
import { Select, SelectGroup, SelectIcon, Tooltip } from "@/react/index";
import DemoItem from "../demo/DemoItem";
import DemoMatrix from "../demo/DemoMatrix";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const sizes = ["2xs", "xs", "sm", "md", "lg", "xl"];

const countries = ["France", "Germany", "Italy", "Spain"];

export default function SelectPage() {
    const [country, setCountry] = useState("France");

    return (
        <DemoPage
            title="Select"
            description="A native select with a custom chevron. Keyboard, mobile pickers and forms work out of the box."
            tags={["Select", "SelectGroup", "SelectIcon"]}
        >
            <DemoSection
                title="Basic"
                description="Controlled with value and onChange. Without them, defaultValue picks the selected option."
            >
                <DemoItem label={`selected: ${country}`}>
                    <Select
                        value={country}
                        onChange={(event) => setCountry(event.target.value)}
                        className="rounded-md ring-1 ring-inset"
                        aria-label="Country"
                    >
                        {countries.map((option) => (
                            <option key={option}>{option}</option>
                        ))}
                    </Select>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Colors"
                description="white by default. There is no light style for white, black, glass and transparent: they fall back to solid."
            >
                <DemoMatrix>
                    {(color, variant) => (
                        <Select
                            color={color}
                            variant={variant}
                            className="w-full min-w-40 rounded-md"
                            aria-label={`${color} ${variant} select`}
                        >
                            <option>Option</option>
                            <option>Another option</option>
                        </Select>
                    )}
                </DemoMatrix>
            </DemoSection>

            <DemoSection title="Sizes">
                {sizes.map((size) => (
                    <DemoItem key={size} label={size}>
                        <Select
                            defaultValue="Option"
                            size={size}
                            className="rounded-md ring-1 ring-inset"
                            aria-label={`${size} select`}
                        >
                            <option>Option</option>
                            <option>Another option</option>
                        </Select>
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection
                title="Icon"
                description="Put SelectIcon and your own select in SelectGroup, with value and onChange on the select. Clicking the icon opens the select."
            >
                <DemoItem label="white">
                    <SelectGroup className="rounded-md ring-1 ring-inset">
                        <SelectIcon>
                            <iconify-icon icon="lucide:globe"></iconify-icon>
                        </SelectIcon>
                        <select
                            value={country}
                            onChange={(event) => setCountry(event.target.value)}
                            aria-label="Country with an icon"
                        >
                            {countries.map((option) => (
                                <option key={option}>{option}</option>
                            ))}
                        </select>
                    </SelectGroup>
                </DemoItem>

                <DemoItem label="elevated">
                    <SelectGroup color="black" variant="elevated" className="rounded-md">
                        <SelectIcon>
                            <iconify-icon icon="lucide:arrow-up-down"></iconify-icon>
                        </SelectIcon>
                        <select aria-label="Sort with an icon">
                            <option>Newest first</option>
                            <option>Oldest first</option>
                        </select>
                    </SelectGroup>
                </DemoItem>

                <DemoItem label="disabled">
                    <SelectGroup className="rounded-md ring-1 ring-inset has-[select:disabled]:opacity-50">
                        <SelectIcon>
                            <iconify-icon icon="lucide:lock"></iconify-icon>
                        </SelectIcon>
                        <select disabled aria-label="Disabled select with an icon">
                            <option>Disabled</option>
                        </select>
                    </SelectGroup>
                </DemoItem>
            </DemoSection>

            <DemoSection title="Icon sizes" description="Icons scale with the size prop.">
                {sizes.map((size) => (
                    <DemoItem key={size} label={size}>
                        <SelectGroup size={size} className="rounded-md ring-1 ring-inset">
                            <SelectIcon>
                                <iconify-icon icon="lucide:globe"></iconify-icon>
                            </SelectIcon>
                            <select aria-label={`${size} select with an icon`}>
                                <option>Option</option>
                                <option>Another option</option>
                            </select>
                        </SelectGroup>
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection
                title="Placeholder and groups"
                description="An empty defaultValue selects a disabled first option as a placeholder; optgroup works as usual."
            >
                <Select
                    required
                    className="w-56 rounded-md ring-1 ring-inset invalid:text-gray-400"
                    defaultValue=""
                    aria-label="Timezone"
                >
                    <option value="" disabled>
                        Choose a timezone
                    </option>
                    <optgroup label="Europe">
                        <option>Europe/Paris</option>
                        <option>Europe/London</option>
                        <option>Europe/Berlin</option>
                    </optgroup>
                    <optgroup label="America">
                        <option>America/New_York</option>
                        <option>America/Los_Angeles</option>
                    </optgroup>
                </Select>
            </DemoSection>

            <DemoSection title="States">
                <DemoItem label="disabled">
                    <Select
                        defaultValue="Disabled"
                        disabled
                        className="rounded-md ring-1 ring-inset disabled:opacity-50"
                        aria-label="Disabled select"
                    >
                        <option>Disabled</option>
                    </Select>
                </DemoItem>

                <DemoItem label="with Tooltip">
                    <Tooltip tooltip="Sort order of the list">
                        {({ trigger }) => (
                            <Select
                                defaultValue="Newest first"
                                {...trigger}
                                className="rounded-md ring-1 ring-inset"
                                aria-label="Sort"
                            >
                                <option>Newest first</option>
                                <option>Oldest first</option>
                            </Select>
                        )}
                    </Tooltip>
                </DemoItem>
            </DemoSection>

            <DemoSection title="Shapes">
                <Select
                    defaultValue="rounded-none"
                    className="ring-1 ring-inset"
                    aria-label="Square select"
                >
                    <option>rounded-none</option>
                </Select>
                <Select
                    defaultValue="rounded-lg"
                    className="rounded-lg ring-1 ring-inset"
                    aria-label="Rounded select"
                >
                    <option>rounded-lg</option>
                </Select>
                <Select
                    defaultValue="rounded-full"
                    color="gray"
                    className="rounded-full"
                    aria-label="Pill select"
                >
                    <option>rounded-full</option>
                </Select>
                <Select
                    defaultValue="transparent"
                    color="transparent"
                    className="rounded-md font-semibold hover:bg-gray-100"
                    aria-label="Inline select"
                >
                    <option>transparent</option>
                </Select>
            </DemoSection>
        </DemoPage>
    );
}
