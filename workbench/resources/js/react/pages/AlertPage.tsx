import clsx from "clsx";
import { useState } from "react";
import { Alert, Button } from "@/react/index";
import DemoMatrix from "../demo/DemoMatrix";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const sizes = ["2xs", "xs", "sm", "base", "lg", "xl"];
const styles = [
    { color: "emerald", variant: "light", className: "rounded-none", label: "rounded-none" },
    {
        color: "emerald",
        variant: "light",
        className: "rounded-full px-5",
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
            description="A message banner with an optional icon. sky (light variant) and size lg by default."
            tags={["Alert"]}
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
                            size="base"
                            className={clsx(
                                "w-full min-w-52 rounded-md",
                                color === "white" && variant !== "elevated" && "ring-1 ring-inset",
                            )}
                            icon={<iconify-icon icon="lucide:info" />}
                        >
                            Your trial ends soon.
                        </Alert>
                    )}
                </DemoMatrix>
            </DemoSection>

            <DemoSection title="Sizes" description="Scales padding, text and icon.">
                <div className="flex w-full flex-col items-start gap-2">
                    {sizes.map((size) => (
                        <Alert
                            key={size}
                            size={size}
                            className="rounded-md"
                            icon={<iconify-icon icon="lucide:info" />}
                        >
                            Size {size}
                        </Alert>
                    ))}
                </div>
            </DemoSection>

            <DemoSection title="Without icon">
                <Alert color="gray" className="w-full rounded-md">
                    Scheduled maintenance on Sunday from 2:00 to 4:00 UTC.
                </Alert>
            </DemoSection>

            <DemoSection
                title="Title, description and actions"
                description="The content is children: compose freely. Links are underlined automatically."
            >
                <Alert
                    color="amber"
                    className="w-full rounded-lg"
                    icon={<iconify-icon icon="lucide:triangle-alert" />}
                >
                    <div className="flex grow flex-col gap-1">
                        <p className="font-semibold">Your subscription is about to expire</p>
                        <p className="text-sm">
                            Renew before June 30 to keep access to your projects.{" "}
                            <a href="#title-description-and-actions">Learn more</a>
                        </p>
                        <div className="mt-2 flex gap-2">
                            <Button size="sm" color="amber" className="rounded-md">
                                Renew now
                            </Button>
                            <Button
                                size="sm"
                                color="transparent"
                                className="rounded-md hover:bg-amber-400/20"
                            >
                                Remind me later
                            </Button>
                        </div>
                    </div>
                </Alert>
            </DemoSection>

            <DemoSection
                title="Dismissible"
                description="Add a close button and render the alert conditionally."
            >
                <div className="w-full">
                    {open ? (
                        <Alert
                            color="sky"
                            className="items-center rounded-md"
                            icon={<iconify-icon icon="lucide:info" />}
                        >
                            <span className="grow">You can dismiss this message.</span>
                            <Button
                                size="xs"
                                color="transparent"
                                className="-my-1 rounded-md hover:bg-sky-400/20"
                                aria-label="Dismiss"
                                onClick={() => setOpen(false)}
                                icon={<iconify-icon icon="lucide:x" />}
                            />
                        </Alert>
                    ) : (
                        <Button
                            size="sm"
                            color="white"
                            className="rounded-md ring-1 ring-inset"
                            onClick={() => setOpen(true)}
                        >
                            Show again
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
                            {style.label}
                        </Alert>
                    ))}
                </div>
            </DemoSection>
        </DemoPage>
    );
}
