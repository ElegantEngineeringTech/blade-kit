import { useState } from "react";
import type { Placement } from "@floating-ui/react";
import {
    Button,
    ButtonContent,
    ButtonIcon,
    Tag,
    TagContent,
    TagIcon,
    Tooltip,
} from "@/react/index";
import DemoItem from "../demo/DemoItem";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const placements: Placement[] = ["top", "right", "bottom", "left"];

const toolbar = [
    { icon: "lucide:bold", label: "Bold", shortcut: "⌘B" },
    { icon: "lucide:italic", label: "Italic", shortcut: "⌘I" },
    { icon: "lucide:underline", label: "Underline", shortcut: "⌘U" },
    { icon: "lucide:link", label: "Link", shortcut: "⌘K" },
];

export default function TooltipPage() {
    const [pinned, setPinned] = useState(false);

    return (
        <DemoPage
            title="Tooltip"
            description='A small label shown on hover and focus. Built on Popover with role="tooltip": no focus trap, no backdrop, and aria-describedby on the trigger while open.'
            tags={["Tooltip"]}
        >
            <DemoSection
                title="Basic"
                description="Spread the trigger render prop on any element; it wires mouse and focus events."
            >
                <Tooltip tooltip="Hello from the tooltip">
                    {({ trigger }) => (
                        <Button {...trigger} color="white" className="rounded-md ring-1 ring-inset">
                            <ButtonContent>Hover or focus me</ButtonContent>
                        </Button>
                    )}
                </Tooltip>
            </DemoSection>

            <DemoSection
                title="Placement"
                description="top by default. Flips when there is no room."
            >
                {placements.map((placement) => (
                    <Tooltip key={placement} placement={placement} tooltip={placement}>
                        {({ trigger }) => (
                            <Button
                                {...trigger}
                                color="white"
                                className="rounded-md font-mono ring-1 ring-inset"
                            >
                                <ButtonContent>{placement}</ButtonContent>
                            </Button>
                        )}
                    </Tooltip>
                ))}
            </DemoSection>

            <DemoSection
                title="Toolbar"
                description="The usual home for tooltips: labelling icon-only buttons."
            >
                <div className="flex gap-1 rounded-lg bg-white p-1 shadow-sm ring-1 ring-gray-200">
                    {toolbar.map((item) => (
                        <Tooltip
                            key={item.label}
                            tooltip={
                                <span className="flex items-center gap-2">
                                    {item.label}
                                    <span className="font-mono text-xs text-white/60">
                                        {item.shortcut}
                                    </span>
                                </span>
                            }
                        >
                            {({ trigger }) => (
                                <Button
                                    {...trigger}
                                    color="transparent"
                                    size="sm"
                                    className="rounded-md hover:bg-gray-100"
                                    aria-label={item.label}
                                >
                                    <ButtonIcon>
                                        <iconify-icon icon={item.icon} />
                                    </ButtonIcon>
                                </Button>
                            )}
                        </Tooltip>
                    ))}
                </div>
            </DemoSection>

            <DemoSection
                title="On any element"
                description="Non-interactive triggers need tabIndex={0} to be reachable with the keyboard."
            >
                <DemoItem label="icon">
                    <Tooltip tooltip="Prices include VAT.">
                        {({ trigger }) => (
                            <span
                                {...trigger}
                                tabIndex={0}
                                className="inline-flex rounded-full text-xl text-gray-400 outline-offset-2 hover:text-gray-900"
                            >
                                <iconify-icon icon="lucide:info" />
                            </span>
                        )}
                    </Tooltip>
                </DemoItem>

                <DemoItem label="tag">
                    <Tooltip tooltip="Waiting for review since 2 days">
                        {({ trigger }) => (
                            <Tag
                                {...trigger}
                                tabIndex={0}
                                color="amber"
                                variant="light"
                                className="rounded-md"
                            >
                                <TagIcon>
                                    <iconify-icon icon="lucide:clock" />
                                </TagIcon>
                                <TagContent>Pending</TagContent>
                            </Tag>
                        )}
                    </Tooltip>
                </DemoItem>

                <DemoItem label="text">
                    <p className="text-sm">
                        Your plan renews on{" "}
                        <Tooltip tooltip="Monday, June 30, 2027 at 00:00 UTC">
                            {({ trigger }) => (
                                <span
                                    {...trigger}
                                    tabIndex={0}
                                    className="underline decoration-dotted underline-offset-4"
                                >
                                    June 30
                                </span>
                            )}
                        </Tooltip>{" "}
                        .
                    </p>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Long content"
                description="Constrain the width with a class on the tooltip content."
            >
                <Tooltip
                    tooltip={
                        <span className="block max-w-56 text-left">
                            Workspaces group projects, members and billing. You can switch between
                            them at any time.
                        </span>
                    }
                >
                    {({ trigger }) => (
                        <Button {...trigger} color="white" className="rounded-md ring-1 ring-inset">
                            <ButtonContent>What is this?</ButtonContent>
                        </Button>
                    )}
                </Tooltip>
            </DemoSection>

            <DemoSection
                title="Controlled"
                description="open and onOpenChange expose the open state, to pin a tooltip or open it from code."
            >
                <Tooltip
                    open={pinned}
                    onOpenChange={setPinned}
                    placement="right"
                    tooltip="I can be opened from anywhere"
                >
                    {({ trigger }) => (
                        <Button {...trigger} color="white" className="rounded-md ring-1 ring-inset">
                            <ButtonContent>Target</ButtonContent>
                        </Button>
                    )}
                </Tooltip>

                <Button color="black" className="rounded-md" onClick={() => setPinned(!pinned)}>
                    <ButtonContent>{pinned ? "Hide" : "Show"} tooltip</ButtonContent>
                </Button>
            </DemoSection>
        </DemoPage>
    );
}
