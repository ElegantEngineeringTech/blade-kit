import { useState } from "react";
import clsx from "clsx";
import { Checkbox, InputCard, Radio } from "@/react/index";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const shippings = [
    { name: "Standard", delay: "4–6 business days", price: "Free" },
    { name: "Express", delay: "2–3 business days", price: "€9.90" },
    { name: "Overnight", delay: "Next business day", price: "€24.90" },
];

const addons = [
    { icon: "lucide:shield-check", name: "Insurance" },
    { icon: "lucide:gift", name: "Gift wrap" },
    { icon: "lucide:leaf", name: "Carbon offset" },
];

const plans = [
    { name: "Hobby", price: "€0", description: "For side projects." },
    { name: "Pro", price: "€12", description: "For professionals and small teams." },
    { name: "Business", price: "€49", description: "Advanced controls and support." },
];

const accents = [
    {
        name: "emerald",
        className:
            "has-checked:bg-emerald-50 has-checked:ring-emerald-500 has-checked:text-emerald-900",
    },
    {
        name: "rose",
        className: "has-checked:bg-rose-50 has-checked:ring-rose-500 has-checked:text-rose-900",
    },
    {
        name: "sky",
        className: "has-checked:bg-sky-50 has-checked:ring-sky-500 has-checked:text-sky-900",
    },
];

export default function InputCardPage() {
    const [shipping, setShipping] = useState("Standard");
    const [plan, setPlan] = useState("Pro");

    return (
        <DemoPage
            title="Input card"
            description="A clickable label that frames a radio or checkbox with rich content. It highlights itself when the input inside is checked."
            tags={["InputCard"]}
        >
            <DemoSection title="Radio cards" description="One choice among several.">
                <fieldset className="flex w-full max-w-md flex-col gap-2">
                    <legend className="sr-only">Shipping</legend>
                    {shippings.map((option) => (
                        <InputCard key={option.name} className="rounded-lg ring-1 ring-inset">
                            <Radio
                                name="card-shipping"
                                value={option.name}
                                checked={shipping === option.name}
                                onChange={() => setShipping(option.name)}
                            />
                            <div className="-mt-0.5 grow">
                                <p className="font-semibold">{option.name}</p>
                                <p className="text-sm text-gray-500">{option.delay}</p>
                            </div>
                            <p className="font-semibold">{option.price}</p>
                        </InputCard>
                    ))}
                </fieldset>
                <p className="w-full font-mono text-xs text-gray-500">shipping: {shipping}</p>
            </DemoSection>

            <DemoSection title="Checkbox cards" description="Any number of choices.">
                <fieldset className="grid w-full gap-2 sm:grid-cols-3">
                    <legend className="sr-only">Add-ons</legend>
                    {addons.map((addon, i) => (
                        <InputCard
                            key={addon.name}
                            className="flex-col rounded-lg ring-1 ring-inset"
                        >
                            <div className="flex w-full items-start justify-between">
                                <iconify-icon icon={addon.icon} className="text-2xl" />
                                <Checkbox
                                    name="card-addons[]"
                                    value={addon.name}
                                    defaultChecked={i === 1}
                                />
                            </div>
                            <p className="font-semibold">{addon.name}</p>
                        </InputCard>
                    ))}
                </fieldset>
            </DemoSection>

            <DemoSection
                title="Pricing plans"
                description="Hide the radio and let the card carry the state."
            >
                <fieldset className="grid w-full gap-3 md:grid-cols-3">
                    <legend className="sr-only">Plan</legend>
                    {plans.map((option) => (
                        <InputCard
                            key={option.name}
                            className="flex-col gap-1 rounded-xl p-4 ring-1 ring-inset has-checked:bg-sky-50 has-checked:ring-2 has-checked:ring-sky-500"
                        >
                            <Radio
                                name="card-plan"
                                value={option.name}
                                className="sr-only"
                                checked={plan === option.name}
                                onChange={() => setPlan(option.name)}
                            />
                            <p className="font-semibold">{option.name}</p>
                            <p>
                                <span className="text-3xl font-bold">{option.price}</span>
                                <span className="text-sm text-gray-500"> / month</span>
                            </p>
                            <p className="text-sm text-gray-500">{option.description}</p>
                        </InputCard>
                    ))}
                </fieldset>
            </DemoSection>

            <DemoSection
                title="Custom checked style"
                description="Override the defaults with has-checked: utilities."
            >
                <div className="flex flex-wrap gap-2">
                    {accents.map((accent) => (
                        <InputCard
                            key={accent.name}
                            className={clsx(
                                "items-center rounded-full px-4 py-2 ring-1 ring-inset",
                                accent.className,
                            )}
                        >
                            <Checkbox
                                name="card-colors[]"
                                value={accent.name}
                                defaultChecked
                                className="text-current"
                            />
                            {accent.name}
                        </InputCard>
                    ))}
                </div>
            </DemoSection>

            <DemoSection
                title="Disabled"
                description="Style a disabled card with has-disabled: utilities."
            >
                <InputCard className="w-full max-w-md rounded-lg ring-1 ring-inset has-disabled:cursor-not-allowed has-disabled:opacity-50 has-disabled:hover:bg-white">
                    <Radio name="card-disabled" disabled />
                    <div className="-mt-0.5">
                        <p className="font-semibold">Enterprise</p>
                        <p className="text-sm text-gray-500">Contact sales to enable this plan.</p>
                    </div>
                </InputCard>
            </DemoSection>
        </DemoPage>
    );
}
