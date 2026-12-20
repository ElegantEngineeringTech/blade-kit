import { useState } from "react";
import { Select, Tooltip } from "@/react/index";
import DemoItem from "../demo/DemoItem";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const colors = [
    { color: "white", variant: "solid" },
    { color: "gray", variant: "solid" },
    { color: "gray", variant: "light" },
    { color: "black", variant: "solid" },
    { color: "sky", variant: "light" },
    { color: "emerald", variant: "light" },
    { color: "rose", variant: "light" },
    { color: "white", variant: "elevated" },
    { color: "gray", variant: "elevated" },
    { color: "black", variant: "elevated" },
];
const sizes = ["2xs", "xs", "sm", "base", "lg", "xl"];

const countries = ["France", "Germany", "Italy", "Spain"];

export default function SelectPage() {
    const [country, setCountry] = useState("France");

    return (
        <DemoPage
            title="Select"
            description="A native select with a custom chevron. Keyboard, mobile pickers and forms work out of the box."
            tags={["Select"]}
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

            <DemoSection title="Colors" description="white by default.">
                {colors.map((item) => (
                    <DemoItem
                        key={`${item.color}-${item.variant}`}
                        label={
                            item.variant !== "solid"
                                ? `${item.color} (${item.variant})`
                                : item.color
                        }
                    >
                        <Select
                            defaultValue="Option"
                            color={item.color}
                            variant={item.variant}
                            className="rounded-md ring-1 ring-inset"
                            aria-label={`${item.color} ${item.variant} select`}
                        >
                            <option>Option</option>
                            <option>Another option</option>
                        </Select>
                    </DemoItem>
                ))}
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
