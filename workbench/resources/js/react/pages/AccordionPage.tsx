import clsx from "clsx";
import { useState } from "react";
import {
    Accordion,
    AccordionButton,
    AccordionContent,
    Button,
    ButtonContent,
    ButtonIcon,
    Field,
    FieldLabel,
    Input,
    Switch,
} from "@/react/index";
import DemoItem from "../demo/DemoItem";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const faq = [
    {
        question: "What is Blade Kit?",
        answer: "A collection of Blade, Vue and React components with sensible defaults, styled through data attributes and utility classes.",
    },
    {
        question: "Do I need Alpine.js?",
        answer: "Not in React. The Blade components use it for popovers, accordions, ranges and the copy button.",
    },
    {
        question: "Can I use it with Inertia?",
        answer: "Yes. The React components are plain React 19 components with no router or store assumptions.",
    },
];

const sections = [
    { icon: "lucide:user", title: "Account" },
    { icon: "lucide:bell", title: "Notifications" },
    { icon: "lucide:lock", title: "Privacy" },
];

const steps = ["Cart", "Shipping", "Payment"];

function Chevron({ expanded }: { expanded: boolean }) {
    return (
        <iconify-icon
            icon="lucide:chevron-down"
            className={clsx("transition-transform", expanded && "rotate-180")}
        />
    );
}

export default function AccordionPage() {
    const [details, setDetails] = useState(false);

    // Only one item open at a time.
    const [openStep, setOpenStep] = useState<string | null>("Cart");

    return (
        <DemoPage
            title="Accordion"
            description="A disclosure that shows and hides its content with a height animation. Ctrl+F finds text inside collapsed panels and opens them. Compose it from AccordionButton and AccordionContent; render functions receive expanded."
            tags={["Accordion", "AccordionButton", "AccordionContent"]}
        >
            <DemoSection
                title="Basic"
                description="Collapsed by default. AccordionButton wires the click handler and aria attributes."
            >
                <Accordion className="w-full max-w-md rounded-lg ring-1 ring-gray-200">
                    <AccordionButton color="transparent" className="w-full font-semibold">
                        {({ expanded }) => (
                            <>
                                <ButtonContent>Shipping details</ButtonContent>
                                <ButtonIcon>
                                    <Chevron expanded={expanded} />
                                </ButtonIcon>
                            </>
                        )}
                    </AccordionButton>

                    <AccordionContent className="px-3 pb-3 text-sm text-gray-600">
                        Orders ship within 2 business days. You will receive a tracking link by
                        email.
                    </AccordionContent>
                </Accordion>
            </DemoSection>

            <DemoSection
                title="Expanded"
                description="Open on first render with the defaultExpanded prop."
            >
                <Accordion
                    defaultExpanded
                    className="w-full max-w-md rounded-lg ring-1 ring-gray-200"
                >
                    <AccordionButton color="transparent" className="w-full font-semibold">
                        {({ expanded }) => (
                            <>
                                <ButtonContent>Order summary</ButtonContent>
                                <ButtonIcon>
                                    <Chevron expanded={expanded} />
                                </ButtonIcon>
                            </>
                        )}
                    </AccordionButton>

                    <AccordionContent>
                        <dl className="grid grid-cols-2 gap-1 px-3 pb-3 text-sm">
                            <dt className="text-gray-500">Subtotal</dt>
                            <dd className="text-right">€48.00</dd>
                            <dt className="text-gray-500">Shipping</dt>
                            <dd className="text-right">€4.90</dd>
                            <dt className="font-semibold">Total</dt>
                            <dd className="text-right font-semibold">€52.90</dd>
                        </dl>
                    </AccordionContent>
                </Accordion>
            </DemoSection>

            <DemoSection
                title="Controlled"
                description="expanded and onExpandedChange sync the state with your own state."
            >
                <DemoItem label={`expanded: ${details}`}>
                    <div className="flex w-full max-w-md flex-col gap-3">
                        <Button
                            color="white"
                            className="self-start rounded-md ring-1 ring-inset"
                            onClick={() => setDetails(!details)}
                        >
                            <ButtonContent>
                                {details ? "Collapse" : "Expand"} from outside
                            </ButtonContent>
                        </Button>

                        <Accordion
                            expanded={details}
                            onExpandedChange={setDetails}
                            className="rounded-lg ring-1 ring-gray-200"
                        >
                            <AccordionButton className="w-full font-semibold">
                                <ButtonContent>Technical details</ButtonContent>
                            </AccordionButton>

                            <AccordionContent className="px-3 pb-3 text-sm text-gray-600">
                                Built with Tailwind CSS v4 and React 19. No runtime dependencies
                                beyond Floating UI for popovers.
                            </AccordionContent>
                        </Accordion>
                    </div>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="FAQ list"
                description="Stack accordions inside a divided container."
            >
                <div className="w-full max-w-xl divide-y divide-gray-200 rounded-lg ring-1 ring-gray-200">
                    {faq.map((item) => (
                        <Accordion key={item.question}>
                            <AccordionButton
                                color="transparent"
                                size="lg"
                                className="w-full text-left font-semibold"
                            >
                                {({ expanded }) => (
                                    <>
                                        <ButtonContent>{item.question}</ButtonContent>
                                        <ButtonIcon>
                                            <iconify-icon
                                                icon={expanded ? "lucide:minus" : "lucide:plus"}
                                            />
                                        </ButtonIcon>
                                    </>
                                )}
                            </AccordionButton>

                            <AccordionContent className="px-3 pb-3 text-gray-600">
                                {item.answer}
                            </AccordionContent>
                        </Accordion>
                    ))}
                </div>
            </DemoSection>

            <DemoSection
                title="One at a time"
                description="Bind each item to shared state to close the others when one opens."
            >
                <div className="w-full max-w-xl divide-y divide-gray-200 rounded-lg ring-1 ring-gray-200">
                    {steps.map((step, i) => (
                        <Accordion
                            key={step}
                            expanded={openStep === step}
                            onExpandedChange={(expanded) => setOpenStep(expanded ? step : null)}
                        >
                            <AccordionButton color="transparent" className="w-full font-semibold">
                                <ButtonIcon>
                                    <span className="flex size-full items-center justify-center rounded-full bg-gray-100 text-xs">
                                        {i + 1}
                                    </span>
                                </ButtonIcon>
                                <ButtonContent>{step}</ButtonContent>
                            </AccordionButton>

                            <AccordionContent className="px-3 pb-3 text-sm text-gray-600">
                                Step {i + 1}: {step}.
                            </AccordionContent>
                        </Accordion>
                    ))}
                </div>
            </DemoSection>

            <DemoSection
                title="Separated cards"
                description="Same component, styled as individual cards with a leading icon."
            >
                <div className="flex w-full max-w-xl flex-col gap-2">
                    {sections.map((section, i) => (
                        <Accordion
                            key={section.title}
                            defaultExpanded={i === 0}
                            className="rounded-lg bg-white shadow-sm ring-1 ring-gray-200"
                        >
                            <AccordionButton
                                color="transparent"
                                className="w-full rounded-lg font-semibold"
                            >
                                {({ expanded }) => (
                                    <>
                                        <ButtonIcon>
                                            <iconify-icon icon={section.icon} />
                                        </ButtonIcon>
                                        <ButtonContent>{section.title}</ButtonContent>
                                        <ButtonIcon>
                                            <iconify-icon
                                                icon="lucide:chevron-right"
                                                className={clsx(
                                                    "text-gray-400 transition-transform",
                                                    expanded && "rotate-90",
                                                )}
                                            />
                                        </ButtonIcon>
                                    </>
                                )}
                            </AccordionButton>

                            <AccordionContent className="flex flex-col gap-2 border-t border-gray-200 p-3 text-sm">
                                <label className="flex items-center justify-between gap-3">
                                    Enable {section.title.toLowerCase()} settings
                                    <Switch defaultChecked={i === 0} />
                                </label>
                            </AccordionContent>
                        </Accordion>
                    ))}
                </div>
            </DemoSection>

            <DemoSection
                title="Custom trigger"
                description="Any element can toggle the accordion: spread the trigger props a render function receives."
            >
                <Accordion className="w-full max-w-md">
                    {({ expanded, trigger }) => (
                        <>
                            <button
                                {...trigger}
                                type="button"
                                className="text-sm font-semibold text-sky-600 hover:underline"
                            >
                                {expanded ? "Hide advanced options" : "Show advanced options"}
                            </button>

                            <AccordionContent className="mt-3 flex flex-col gap-3">
                                <Field>
                                    <FieldLabel htmlFor="accordion-webhook">Webhook URL</FieldLabel>
                                    <Input
                                        id="accordion-webhook"
                                        className="rounded-md ring-1 ring-inset"
                                        placeholder="https://"
                                    />
                                </Field>
                            </AccordionContent>
                        </>
                    )}
                </Accordion>
            </DemoSection>
        </DemoPage>
    );
}
