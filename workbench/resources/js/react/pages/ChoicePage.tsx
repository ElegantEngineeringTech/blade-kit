import { useState } from "react";
import {
    Button,
    ButtonContent,
    Checkbox,
    Choice,
    ChoiceContent,
    ChoiceControl,
    ChoiceHelp,
    ChoiceItem,
    ChoiceLabel,
    Field,
    FieldLabel,
    Radio,
} from "@/react/index";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const sizes = ["2xs", "xs", "sm", "md", "lg", "xl"];
const colors = ["black", "gray", "sky", "emerald", "rose", "purple", "amber", "transparent"];

const privacyOptions = [
    { title: "Public", help: "Anyone on the internet can view this project." },
    { title: "Team", help: "Only members of your workspace have access." },
    { title: "Private", help: "Only you can see and edit this project." },
];

export default function ChoicePage() {
    const [contract, setContract] = useState("acme");
    const [privacy, setPrivacy] = useState("Team");

    return (
        <DemoPage
            title="Choice"
            description="A bare container and composable item building blocks for radio, checkbox or switch lists. Style the container yourself with Tailwind utilities."
            tags={[
                "Choice",
                "ChoiceItem",
                "ChoiceControl",
                "ChoiceContent",
                "ChoiceLabel",
                "ChoiceHelp",
            ]}
        >
            <DemoSection
                title="Radio list"
                description="Wrap the input and content in ChoiceControl so the row stays clickable with no id/htmlFor needed, while trailing buttons sit outside the label."
            >
                <Field className="w-full max-w-2xl">
                    <FieldLabel>Type de contrat</FieldLabel>

                    <Choice
                        size="xl"
                        className="rounded-lg bg-white shadow-xs ring-1 ring-gray-200"
                    >
                        <ChoiceItem>
                            <ChoiceControl>
                                <Radio
                                    name="react-contract"
                                    value="youdji"
                                    checked={contract === "youdji"}
                                    onChange={() => setContract("youdji")}
                                />
                                <ChoiceContent>
                                    <ChoiceLabel>Contrat Youdji</ChoiceLabel>
                                    <ChoiceHelp>Pré-rempli · e-signature</ChoiceHelp>
                                </ChoiceContent>
                            </ChoiceControl>
                        </ChoiceItem>

                        <ChoiceItem>
                            <ChoiceControl>
                                <Radio
                                    name="react-contract"
                                    value="acme"
                                    checked={contract === "acme"}
                                    onChange={() => setContract("acme")}
                                />
                                <ChoiceContent>
                                    <ChoiceLabel>Acme - FR</ChoiceLabel>
                                    <ChoiceHelp>Contrat client · e-signature</ChoiceHelp>
                                </ChoiceContent>
                            </ChoiceControl>
                            <div className="flex shrink-0 items-center gap-3 pe-3">
                                <span className="text-sm text-gray-500">
                                    Réf.{" "}
                                    <strong className="font-semibold text-gray-900">C-512</strong>
                                </span>
                                <Button size="sm" color="white" className="rounded-md">
                                    <ButtonContent>Prévisualiser</ButtonContent>
                                </Button>
                            </div>
                        </ChoiceItem>

                        <ChoiceItem>
                            <ChoiceControl>
                                <Radio
                                    name="react-contract"
                                    value="other"
                                    checked={contract === "other"}
                                    onChange={() => setContract("other")}
                                />
                                <ChoiceContent>
                                    <ChoiceLabel>Autre contrat</ChoiceLabel>
                                    <ChoiceHelp>Déposer un PDF</ChoiceHelp>
                                </ChoiceContent>
                            </ChoiceControl>
                        </ChoiceItem>
                    </Choice>
                </Field>
                <p className="w-full font-mono text-xs text-gray-500">contract: {contract}</p>
            </DemoSection>

            <DemoSection
                title="Sizes"
                description="Matches button, input and select heights at every size (2xs to xl)."
            >
                <div className="flex w-full max-w-md flex-col gap-3">
                    {sizes.map((size) => (
                        <div key={size} className="flex items-center gap-3">
                            <span className="w-8 shrink-0 font-mono text-xs text-gray-500">
                                {size}
                            </span>
                            <Choice
                                size={size}
                                className="grow rounded-lg bg-white ring-1 ring-gray-200"
                            >
                                <ChoiceItem>
                                    <ChoiceControl>
                                        <Radio name={`react-choice-size-${size}`} defaultChecked />
                                        <ChoiceContent>
                                            <ChoiceLabel>Choice {size}</ChoiceLabel>
                                            <ChoiceHelp>Helper text</ChoiceHelp>
                                        </ChoiceContent>
                                    </ChoiceControl>
                                </ChoiceItem>
                            </Choice>
                        </div>
                    ))}
                </div>
            </DemoSection>

            <DemoSection
                title="Stacked helper"
                description="Add flex-col on ChoiceContent to stack the helper below the label, and items-start on ChoiceControl to align the radio with the first line."
            >
                <Choice className="w-full max-w-md rounded-lg bg-white ring-1 ring-gray-200">
                    {privacyOptions.map((option) => (
                        <ChoiceItem key={option.title}>
                            <ChoiceControl className="items-start">
                                <Radio
                                    name="react-choice-privacy"
                                    value={option.title}
                                    checked={privacy === option.title}
                                    onChange={() => setPrivacy(option.title)}
                                />
                                <ChoiceContent className="flex-col">
                                    <ChoiceLabel>{option.title}</ChoiceLabel>
                                    <ChoiceHelp>{option.help}</ChoiceHelp>
                                </ChoiceContent>
                            </ChoiceControl>
                        </ChoiceItem>
                    ))}
                </Choice>
            </DemoSection>

            <DemoSection
                title="Checkboxes and disabled"
                description="Works with checkboxes or switches too. Disabled inputs dim the row and disable hover."
            >
                <Choice className="w-full max-w-md rounded-lg bg-white ring-1 ring-gray-200">
                    <ChoiceItem>
                        <ChoiceControl>
                            <Checkbox
                                name="react-choice-notifications[]"
                                value="email"
                                defaultChecked
                            />
                            <ChoiceContent>
                                <ChoiceLabel>Email</ChoiceLabel>
                                <ChoiceHelp>Daily summary</ChoiceHelp>
                            </ChoiceContent>
                        </ChoiceControl>
                    </ChoiceItem>

                    <ChoiceItem>
                        <ChoiceControl>
                            <Checkbox name="react-choice-notifications[]" value="push" />
                            <ChoiceContent>
                                <ChoiceLabel>Push</ChoiceLabel>
                                <ChoiceHelp>Instant alerts</ChoiceHelp>
                            </ChoiceContent>
                        </ChoiceControl>
                    </ChoiceItem>

                    <ChoiceItem>
                        <ChoiceControl>
                            <Checkbox name="react-choice-notifications[]" value="sms" disabled />
                            <ChoiceContent>
                                <ChoiceLabel>SMS</ChoiceLabel>
                                <ChoiceHelp>Unavailable on this plan</ChoiceHelp>
                            </ChoiceContent>
                        </ChoiceControl>
                    </ChoiceItem>
                </Choice>
            </DemoSection>

            <DemoSection
                title="Colors"
                description="Set color on Choice (or override it on a single ChoiceItem) to color the checked left indicator. Use transparent to hide it."
            >
                <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
                    {colors.map((color) => (
                        <Choice
                            key={color}
                            color={color}
                            className="rounded-lg bg-white ring-1 ring-gray-200"
                        >
                            <ChoiceItem>
                                <ChoiceControl>
                                    <Radio
                                        name={`react-choice-color-${color}`}
                                        value={color}
                                        defaultChecked
                                    />
                                    <ChoiceContent>
                                        <ChoiceLabel>{color}</ChoiceLabel>
                                    </ChoiceContent>
                                </ChoiceControl>
                            </ChoiceItem>
                        </Choice>
                    ))}
                </div>
            </DemoSection>
        </DemoPage>
    );
}
