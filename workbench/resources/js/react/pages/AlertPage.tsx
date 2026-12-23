import { useState } from "react";
import { Alert, AlertContent, AlertIcon, Button, ButtonContent, ButtonIcon } from "@/react/index";
import DemoMatrix from "../demo/DemoMatrix";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const sizes = ["2xs", "xs", "sm", "md", "lg", "xl"];
const styles = [
    { color: "emerald", variant: "light", className: "rounded-none", label: "rounded-none" },
    {
        color: "emerald",
        variant: "light",
        className: "rounded-full px-4",
        label: "rounded-full",
    },
    {
        color: "white",
        variant: "solid",
        className: "rounded-md ring-1 ring-inset",
        label: "ring-1",
    },
    { color: "emerald", variant: "light", className: "border-l-4", label: "border-l-4" },
    {
        color: "white",
        variant: "solid",
        className: "rounded-md shadow-md ring-1 ring-inset",
        label: "white + shadow-md",
    },
    {
        color: "rose",
        variant: "light",
        className: "rounded-md shadow-lg",
        label: "colored shadow-lg",
    },
];

export default function AlertPage() {
    const [open, setOpen] = useState(true);

    return (
        <DemoPage
            title="Alert"
            description="A message banner, composed from AlertIcon and AlertContent. sky (light variant) and size lg by default."
            tags={["Alert", "AlertIcon", "AlertContent"]}
        >
            <DemoSection
                title="Colors"
                description="Every color in every variant: light for inline feedback, solid and elevated for high-emphasis messages. There is no light style for white, black, glass and transparent: they fall back to solid."
            >
                <DemoMatrix>
                    {(color, variant) => (
                        <Alert
                            color={color}
                            variant={variant}
                            size="md"
                            className="w-full min-w-52 rounded-md"
                        >
                            <AlertIcon>
                                <iconify-icon icon="lucide:info" />
                            </AlertIcon>
                            <AlertContent>Your trial ends soon.</AlertContent>
                        </Alert>
                    )}
                </DemoMatrix>
            </DemoSection>

            <DemoSection title="Sizes" description="Scales padding, text and icon.">
                <div className="flex w-full flex-col items-start gap-2">
                    {sizes.map((size) => (
                        <Alert key={size} size={size} className="rounded-md">
                            <AlertIcon>
                                <iconify-icon icon="lucide:info" />
                            </AlertIcon>
                            <AlertContent>Size {size}</AlertContent>
                        </Alert>
                    ))}
                </div>
            </DemoSection>

            <DemoSection title="Without icon">
                <Alert color="gray" className="w-full rounded-md">
                    <AlertContent>
                        Scheduled maintenance on Sunday from 2:00 to 4:00 UTC.
                    </AlertContent>
                </Alert>
            </DemoSection>

            <DemoSection
                title="Title, description and actions"
                description="Put anything in AlertContent. Links are underlined automatically."
            >
                <Alert color="amber" className="w-full rounded-lg">
                    <AlertIcon>
                        <iconify-icon icon="lucide:triangle-alert" />
                    </AlertIcon>
                    <AlertContent className="flex flex-col gap-1">
                        <p className="font-semibold">Your subscription is about to expire</p>
                        <p className="text-sm">
                            Renew before June 30 to keep access to your projects.{" "}
                            <a href="#title-description-and-actions">Learn more</a>
                        </p>
                        <div className="mt-2 flex gap-2">
                            <Button size="sm" color="amber" className="rounded-md">
                                <ButtonContent>Renew now</ButtonContent>
                            </Button>
                            <Button
                                size="sm"
                                color="transparent"
                                className="rounded-md hover:bg-amber-400/20"
                            >
                                <ButtonContent>Remind me later</ButtonContent>
                            </Button>
                        </div>
                    </AlertContent>
                </Alert>
            </DemoSection>

            <DemoSection
                title="Dismissible"
                description="Add a button directly in the alert, and render it conditionally. The button has the same space on every side."
            >
                <div className="w-full">
                    {open ? (
                        <Alert color="sky" className="rounded-md">
                            <AlertIcon>
                                <iconify-icon icon="lucide:info" />
                            </AlertIcon>
                            <AlertContent>You can dismiss this message.</AlertContent>
                            <Button
                                size="xs"
                                color="transparent"
                                className="rounded-md hover:bg-sky-400/20"
                                aria-label="Dismiss"
                                onClick={() => setOpen(false)}
                            >
                                <ButtonIcon>
                                    <iconify-icon icon="lucide:x" />
                                </ButtonIcon>
                            </Button>
                        </Alert>
                    ) : (
                        <Button
                            size="sm"
                            color="white"
                            className="rounded-md ring-1 ring-inset"
                            onClick={() => setOpen(true)}
                        >
                            <ButtonContent>Show again</ButtonContent>
                        </Button>
                    )}
                </div>
            </DemoSection>

            <DemoSection title="Styles" description="Shape and accents are utility classes.">
                <div className="grid w-full gap-3 sm:grid-cols-2">
                    {styles.map((style) => (
                        <Alert
                            key={style.label}
                            color={style.color}
                            variant={style.variant}
                            className={style.className}
                        >
                            <AlertContent>{style.label}</AlertContent>
                        </Alert>
                    ))}
                </div>
            </DemoSection>
        </DemoPage>
    );
}
