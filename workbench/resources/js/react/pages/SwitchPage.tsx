import { useState } from "react";
import { FieldContent, FieldHelp, FieldInline, FieldLabel, Switch } from "@/react/index";
import DemoItem from "../demo/DemoItem";
import DemoMatrix from "../demo/DemoMatrix";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const colors = ["white", "black", "gray", "sky", "emerald", "rose", "purple", "yellow", "amber"];
const sizes = ["text-xs", "text-sm", "text-base", "text-lg", "text-xl", "text-2xl"];
const shapes = [
    { className: "rounded", label: "rounded" },
    { className: "rounded-md", label: "rounded-md" },
    { className: "rounded-lg", label: "rounded-lg" },
    { className: "", label: "default" },
    { className: "rounded-full", label: "rounded-full" },
];

const billings = ["Monthly billing", "Yearly billing (−20%)"];

export default function SwitchPage() {
    const [wifi, setWifi] = useState(true);

    const [settings, setSettings] = useState([
        {
            label: "Two-factor authentication",
            help: "Require a code from your phone when signing in.",
            checked: true,
        },
        {
            label: "Login alerts",
            help: "Email me when there is a sign-in from a new device.",
            checked: true,
        },
        {
            label: "Marketing emails",
            help: "News, offers and product announcements.",
            checked: false,
        },
    ]);

    const [billing, setBilling] = useState("Monthly billing");

    return (
        <DemoPage
            title="Switch"
            description='A checkbox with role="switch". Height is 1.2em, so it scales with font size and lines up with text.'
            tags={["Switch"]}
        >
            <DemoSection title="States">
                <DemoItem label="off">
                    <Switch aria-label="Off" />
                </DemoItem>
                <DemoItem label="on">
                    <Switch defaultChecked aria-label="On" />
                </DemoItem>
                <DemoItem label="disabled">
                    <Switch disabled aria-label="Disabled" />
                </DemoItem>
                <DemoItem label="disabled + on">
                    <Switch disabled defaultChecked aria-label="Disabled and on" />
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Colors"
                description="emerald by default. The color only shows when the switch is on."
            >
                <DemoMatrix colors={colors} columns={["off", "on"]}>
                    {(color, state) => (
                        <Switch color={color} defaultChecked={state === "on"} aria-label={color} />
                    )}
                </DemoMatrix>
            </DemoSection>

            <DemoSection
                title="Sizes"
                description="Change the font size on the switch or its parent."
            >
                {sizes.map((size) => (
                    <DemoItem key={size} label={size}>
                        <Switch defaultChecked className={size} aria-label={size} />
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection title="Shapes" description="The thumb radius follows the track radius.">
                {shapes.map((shape) => (
                    <DemoItem key={shape.label} label={shape.label}>
                        <Switch
                            defaultChecked
                            className={`text-lg ${shape.className}`}
                            aria-label={shape.label}
                        />
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection
                title="With label"
                description="Controlled with checked and onChange. Without them, defaultChecked sets the initial state."
            >
                <label className="flex items-center gap-3">
                    <Switch checked={wifi} onChange={(event) => setWifi(event.target.checked)} />
                    Wi-Fi {wifi ? "on" : "off"}
                </label>

                <label className="flex items-center gap-3">
                    Label before
                    <Switch color="sky" />
                </label>
            </DemoSection>

            <DemoSection
                title="Settings list"
                description="FieldInline puts the label and help on the left and the switch on the right."
            >
                <div className="flex w-full max-w-lg flex-col divide-y divide-gray-200">
                    {settings.map((setting, i) => (
                        <FieldInline key={setting.label} className="py-3 first:pt-0 last:pb-0">
                            <FieldContent>
                                <FieldLabel htmlFor={`switch-setting-${i}`}>
                                    {setting.label}
                                </FieldLabel>
                                <FieldHelp>{setting.help}</FieldHelp>
                            </FieldContent>
                            <Switch
                                id={`switch-setting-${i}`}
                                checked={setting.checked}
                                onChange={(event) => {
                                    const checked = event.target.checked;
                                    setSettings((previous) =>
                                        previous.map((item, j) =>
                                            j === i ? { ...item, checked } : item,
                                        ),
                                    );
                                }}
                            />
                        </FieldInline>
                    ))}
                </div>
            </DemoSection>

            <DemoSection
                title="Exclusive switches"
                description='type="radio" drops role="switch" and makes switches with the same name mutually exclusive.'
            >
                <div className="flex flex-col gap-2">
                    {billings.map((option) => (
                        <label key={option} className="flex items-center gap-3">
                            <Switch
                                type="radio"
                                name="switch-billing"
                                color="purple"
                                value={option}
                                checked={billing === option}
                                onChange={() => setBilling(option)}
                            />
                            {option}
                        </label>
                    ))}
                </div>
            </DemoSection>
        </DemoPage>
    );
}
