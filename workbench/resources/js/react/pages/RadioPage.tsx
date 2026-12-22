import { useState } from "react";
import clsx from "clsx";
import { Radio } from "@/react/index";
import DemoItem from "../demo/DemoItem";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const colors = [
    "text-black",
    "text-gray-500",
    "text-sky-500",
    "text-emerald-500",
    "text-rose-500",
    "text-purple-500",
    "text-yellow-500",
    "text-amber-500",
];
const sizes = ["text-xs", "text-sm", "text-base", "text-lg", "text-xl", "text-2xl"];

const deliveries = [
    { label: "Standard", value: "standard" },
    { label: "Express", value: "express" },
    { label: "Pick up in store", value: "pickup" },
];

const themes = ["Light", "Dark", "System"];

const privacies = [
    { title: "Public", help: "Anyone can see this project." },
    { title: "Team", help: "Only members of your team can see it." },
    { title: "Private", help: "Only you can see it." },
];

export default function RadioPage() {
    const [delivery, setDelivery] = useState("standard");
    const [theme, setTheme] = useState("System");
    const [privacy, setPrivacy] = useState("Team");

    return (
        <DemoPage
            title="Radio"
            description="A native radio sized in em, so it scales with text and aligns with the first line of its label. The checked color is the current text color."
            tags={["Radio"]}
        >
            <DemoSection title="States">
                <DemoItem label="unchecked">
                    <Radio name="radio-states-1" aria-label="Unchecked" />
                </DemoItem>
                <DemoItem label="checked">
                    <Radio name="radio-states-2" defaultChecked aria-label="Checked" />
                </DemoItem>
                <DemoItem label="disabled">
                    <Radio
                        name="radio-states-3"
                        disabled
                        className="disabled:opacity-50"
                        aria-label="Disabled"
                    />
                </DemoItem>
                <DemoItem label="disabled + checked">
                    <Radio
                        name="radio-states-4"
                        disabled
                        defaultChecked
                        className="disabled:opacity-50"
                        aria-label="Disabled and checked"
                    />
                </DemoItem>
            </DemoSection>

            <DemoSection title="Colors" description="Set a text color class on the radio.">
                {colors.map((color, i) => (
                    <DemoItem key={color} label={color}>
                        <Radio
                            name={`radio-color-${i}`}
                            defaultChecked
                            className={color}
                            aria-label={color}
                        />
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection title="Sizes" description="Size follows font-size.">
                {sizes.map((size, i) => (
                    <DemoItem key={size} label={size}>
                        <label className={clsx(size, "flex gap-2")}>
                            <Radio name={`radio-size-${i}`} defaultChecked />
                            Label
                        </label>
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection
                title="Group"
                description="Same name, one value. State holds the value of the checked radio."
            >
                <fieldset className="flex flex-col gap-2">
                    <legend className="mb-2 text-sm font-semibold">Delivery</legend>
                    {deliveries.map((option) => (
                        <label key={option.value} className="flex gap-2">
                            <Radio
                                name="radio-delivery"
                                value={option.value}
                                checked={delivery === option.value}
                                onChange={() => setDelivery(option.value)}
                            />
                            {option.label}
                        </label>
                    ))}
                </fieldset>

                <fieldset className="flex flex-col gap-2">
                    <legend className="mb-2 text-sm font-semibold">Theme</legend>
                    <div className="flex gap-4">
                        {themes.map((option) => (
                            <label key={option} className="flex gap-2">
                                <Radio
                                    name="radio-theme"
                                    value={option}
                                    checked={theme === option}
                                    onChange={() => setTheme(option)}
                                />
                                {option}
                            </label>
                        ))}
                    </div>
                </fieldset>

                <p className="w-full font-mono text-xs text-gray-500">
                    delivery: {delivery}, theme: {theme}
                </p>
            </DemoSection>

            <DemoSection title="With description">
                <fieldset className="flex max-w-md flex-col gap-4">
                    <legend className="sr-only">Privacy</legend>
                    {privacies.map((option) => (
                        <label key={option.title} className="flex gap-3">
                            <Radio
                                name="radio-privacy"
                                value={option.title}
                                checked={privacy === option.title}
                                onChange={() => setPrivacy(option.title)}
                            />
                            <span>
                                <span className="block font-semibold">{option.title}</span>
                                <span className="block text-sm text-gray-500">{option.help}</span>
                            </span>
                        </label>
                    ))}
                </fieldset>
            </DemoSection>
        </DemoPage>
    );
}
