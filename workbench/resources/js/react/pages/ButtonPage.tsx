import { useState } from "react";
import { Button, ButtonCopy, Tooltip } from "@/react/index";
import DemoItem from "../demo/DemoItem";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const solid = ["black", "white", "gray", "sky", "emerald", "rose", "purple", "yellow", "amber"];
const light = ["gray", "sky", "emerald", "rose", "purple", "yellow", "amber"];
const sizes = ["2xs", "xs", "sm", "base", "lg", "xl"];

const formatting = [
    { icon: "lucide:bold", label: "Bold (⌘B)" },
    { icon: "lucide:italic", label: "Italic (⌘I)" },
    { icon: "lucide:underline", label: "Underline (⌘U)" },
];

const formatOptions = ["Bold", "Italic", "Underline"];
const sizeOptions = ["S", "M", "L", "XL"];
const checkedColors = [
    { color: "sky", variant: "solid" },
    { color: "emerald", variant: "light" },
    { color: "rose", variant: "solid" },
    { color: "purple", variant: "light" },
    { color: "black", variant: "elevated" },
    { color: "sky", variant: "elevated" },
];
const periods = ["Day", "Week", "Month", "Year"];
const views = [
    { icon: "lucide:list", label: "List" },
    { icon: "lucide:layout-grid", label: "Grid" },
];

export default function ButtonPage() {
    const [sending, setSending] = useState(false);

    function send() {
        setSending(true);
        setTimeout(() => setSending(false), 2000);
    }

    const [formats, setFormats] = useState(["Bold"]);
    const [size, setSize] = useState("M");
    const [period, setPeriod] = useState("Week");
    const [view, setView] = useState("List");
    const [files, setFiles] = useState<string[]>([]);

    return (
        <DemoPage
            title="Button"
            description="Buttons, links, toggles and file pickers sharing one API. Radius and ring are left to you through utility classes."
            tags={["Button", "ButtonCopy"]}
        >
            <DemoSection
                title="Solid colors"
                description="The color prop sets background, text, ring, outline, border and hover colors."
            >
                {solid.map((color) => (
                    <Button key={color} color={color} className="rounded-md ring-1 ring-inset">
                        {color}
                    </Button>
                ))}
            </DemoSection>

            <DemoSection title="Light colors" description="Tinted variants, for secondary actions.">
                {light.map((color) => (
                    <Button
                        key={color}
                        color={color}
                        variant="light"
                        className="rounded-md ring-1 ring-inset"
                    >
                        {color}
                    </Button>
                ))}
                <Button color="transparent" className="rounded-md hover:bg-gray-100">
                    transparent
                </Button>
            </DemoSection>

            <DemoSection
                title="Elevated colors"
                description="Tactile depth variant with a lit top edge, tinted shadow, and press feedback."
            >
                {solid.map((color) => (
                    <Button
                        key={color}
                        color={color}
                        variant="elevated"
                        className="rounded-md ring-1 ring-inset"
                    >
                        {color}
                    </Button>
                ))}
            </DemoSection>

            <DemoSection title="Sizes" description="Controls padding, font size and icon size.">
                {sizes.map((s) => (
                    <DemoItem key={s} label={s}>
                        <Button
                            size={s}
                            color="white"
                            className="rounded-md ring-1 ring-inset"
                            icon={<iconify-icon icon="lucide:sparkles" />}
                        >
                            Button
                        </Button>
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection
                title="Shapes"
                description="Shape is pure utility classes: radius, ring and shadow."
            >
                <Button color="black">rounded-none</Button>
                <Button color="black" className="rounded">
                    rounded
                </Button>
                <Button color="black" className="rounded-lg">
                    rounded-lg
                </Button>
                <Button color="black" className="rounded-full">
                    rounded-full
                </Button>
                <Button color="white" className="rounded-md ring-1 ring-inset">
                    ring-1
                </Button>
                <Button color="white" className="rounded-md shadow-sm ring-1 ring-inset">
                    shadow-sm
                </Button>
                <Button color="sky" className="rounded-md shadow-lg">
                    colored shadow
                </Button>
            </DemoSection>

            <DemoSection
                title="Icons"
                description="Use the icon and iconRight props. Icons are offset by default so the button keeps optical balance."
            >
                <DemoItem label="icon">
                    <Button
                        color="white"
                        className="rounded-md ring-1 ring-inset"
                        icon={<iconify-icon icon="lucide:download" />}
                    >
                        Download
                    </Button>
                </DemoItem>

                <DemoItem label="iconRight">
                    <Button
                        color="white"
                        className="rounded-md ring-1 ring-inset"
                        iconRight={<iconify-icon icon="lucide:arrow-right" />}
                    >
                        Continue
                    </Button>
                </DemoItem>

                <DemoItem label="both">
                    <Button
                        color="white"
                        className="rounded-md ring-1 ring-inset"
                        icon={<iconify-icon icon="lucide:globe" />}
                        iconRight={<iconify-icon icon="lucide:chevrons-up-down" />}
                    >
                        English
                    </Button>
                </DemoItem>

                <DemoItem label="icon only">
                    <Button
                        color="white"
                        className="rounded-md ring-1 ring-inset"
                        aria-label="Edit"
                        icon={<iconify-icon icon="lucide:pencil" />}
                    />
                </DemoItem>

                <DemoItem label="icon only, round">
                    <Button
                        color="black"
                        className="rounded-full"
                        aria-label="Add"
                        icon={<iconify-icon icon="lucide:plus" />}
                    />
                </DemoItem>

                <DemoItem label="offset={false}">
                    <Button
                        color="white"
                        offset={false}
                        className="gap-1 rounded-md ring-1 ring-inset"
                        icon={<iconify-icon icon="lucide:download" />}
                    >
                        Download
                    </Button>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Badge"
                description="The badge prop renders a Badge on the icon, or on the label when there is no icon."
            >
                <DemoItem label="dot">
                    <Button
                        color="white"
                        className="rounded-full ring-1 ring-inset"
                        badge={1}
                        aria-label="Notifications"
                        icon={<iconify-icon icon="lucide:bell" />}
                    />
                </DemoItem>

                <DemoItem label="count on icon">
                    <Button
                        color="white"
                        size="lg"
                        className="rounded-full ring-1 ring-inset"
                        badge={4}
                        aria-label="Cart"
                        icon={<iconify-icon icon="lucide:shopping-bag" />}
                    />
                </DemoItem>

                <DemoItem label="count on label">
                    <Button color="white" className="rounded-md ring-1 ring-inset" badge={12}>
                        <span className="pr-4">Messages</span>
                    </Button>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Disabled"
                description="The disabled prop: dimmed, not clickable, not-allowed cursor."
            >
                <Button color="black" disabled className="rounded-md ring-1 ring-inset">
                    black
                </Button>
                <Button color="white" disabled className="rounded-md ring-1 ring-inset">
                    white
                </Button>
                <Button color="sky" disabled className="rounded-md ring-1 ring-inset">
                    sky
                </Button>
                <Button
                    color="rose"
                    variant="light"
                    disabled
                    className="rounded-md ring-1 ring-inset"
                >
                    rose (light)
                </Button>
            </DemoSection>

            <DemoSection
                title="Loading"
                description="The loading prop swaps the content for a spinner while keeping the width, and sets aria-busy."
            >
                <DemoItem label="loading">
                    <Button color="black" className="rounded-md ring-1 ring-inset" loading>
                        Save changes
                    </Button>
                </DemoItem>

                <DemoItem label="loader prop">
                    <Button
                        color="white"
                        className="rounded-md ring-1 ring-inset"
                        loading
                        loader="Saving…"
                    >
                        Save changes
                    </Button>
                </DemoItem>

                <DemoItem label="click to toggle">
                    <Button
                        color="emerald"
                        className="rounded-md ring-1 ring-inset"
                        loading={sending}
                        onClick={send}
                        icon={<iconify-icon icon="lucide:send" />}
                    >
                        Send
                    </Button>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Links and tags"
                description="Render any element with tag. Links keep the exact same styles."
            >
                <DemoItem label='tag="a"'>
                    <Button
                        tag="a"
                        href="#links-and-tags"
                        color="white"
                        className="rounded-md ring-1 ring-inset"
                        iconRight={<iconify-icon icon="lucide:arrow-up-right" />}
                    >
                        Read the docs
                    </Button>
                </DemoItem>

                <DemoItem label='download="invoice.txt"'>
                    <Button
                        tag="a"
                        href="data:text/plain,Invoice"
                        download="invoice.txt"
                        color="white"
                        className="rounded-md ring-1 ring-inset"
                        icon={<iconify-icon icon="lucide:file-down" />}
                    >
                        Invoice
                    </Button>
                </DemoItem>

                <DemoItem label='type="submit"'>
                    <form onSubmit={(event) => event.preventDefault()}>
                        <Button
                            type="submit"
                            color="black"
                            className="rounded-md ring-1 ring-inset"
                        >
                            Submit
                        </Button>
                    </form>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Tooltip"
                description="Wrap the button in a Tooltip and spread its trigger props."
            >
                {formatting.map((item) => (
                    <Tooltip key={item.label} tooltip={item.label}>
                        {({ trigger }) => (
                            <Button
                                {...trigger}
                                color="white"
                                className="rounded-md ring-1 ring-inset"
                                aria-label={item.label}
                                icon={<iconify-icon icon={item.icon} />}
                            />
                        )}
                    </Tooltip>
                ))}
            </DemoSection>

            <DemoSection
                title="Toggle buttons"
                description="Pass a checkbox or radio as the input prop: the button becomes a label and colorChecked / variantChecked style the checked state. checked and onChange go on the input."
            >
                <DemoItem label={`checkbox: ${formats.join(", ") || "none"}`}>
                    <div className="flex gap-2">
                        {formatOptions.map((option) => (
                            <Button
                                key={option}
                                color="white"
                                colorChecked="black"
                                className="rounded-md ring-1 ring-inset"
                                input={
                                    <input
                                        type="checkbox"
                                        value={option}
                                        checked={formats.includes(option)}
                                        onChange={(event) => {
                                            const checked = event.target.checked;
                                            setFormats((previous) =>
                                                checked
                                                    ? [...previous, option]
                                                    : previous.filter(
                                                          (format) => format !== option,
                                                      ),
                                            );
                                        }}
                                    />
                                }
                            >
                                {option}
                            </Button>
                        ))}
                    </div>
                </DemoItem>

                <DemoItem label={`radio: ${size}`}>
                    <div className="flex gap-2">
                        {sizeOptions.map((option) => (
                            <Button
                                key={option}
                                color="white"
                                colorChecked="black"
                                className="rounded-md ring-1 ring-inset"
                                input={
                                    <input
                                        type="radio"
                                        name="button-radio"
                                        value={option}
                                        checked={size === option}
                                        onChange={() => setSize(option)}
                                    />
                                }
                            >
                                {option}
                            </Button>
                        ))}
                    </div>
                </DemoItem>

                <DemoItem label="colorChecked">
                    <div className="flex flex-wrap gap-2">
                        {checkedColors.map((item) => (
                            <Button
                                key={`${item.color}-${item.variant}`}
                                color="white"
                                colorChecked={item.color}
                                variantChecked={item.variant}
                                className="rounded-md ring-1 ring-inset"
                                input={
                                    <input
                                        type="checkbox"
                                        value={`${item.color}-${item.variant}`}
                                        defaultChecked
                                    />
                                }
                            >
                                {item.variant !== "solid"
                                    ? `${item.color} (${item.variant})`
                                    : item.color}
                            </Button>
                        ))}
                    </div>
                </DemoItem>
            </DemoSection>

            <DemoSection title="Segmented control" description="Radio buttons on a tinted track.">
                <DemoItem label={period}>
                    <div className="flex rounded-lg bg-gray-100 p-1 *:rounded-md *:has-checked:shadow-sm">
                        {periods.map((option) => (
                            <Button
                                key={option}
                                color="transparent"
                                colorChecked="white"
                                className="not-has-checked:text-gray-500 hover:text-gray-900"
                                input={
                                    <input
                                        type="radio"
                                        name="segment"
                                        value={option}
                                        checked={period === option}
                                        onChange={() => setPeriod(option)}
                                    />
                                }
                            >
                                {option}
                            </Button>
                        ))}
                    </div>
                </DemoItem>

                <DemoItem label={view}>
                    <div className="flex rounded-full bg-gray-100 p-1 *:rounded-full">
                        {views.map((option) => (
                            <Button
                                key={option.label}
                                color="transparent"
                                colorChecked="black"
                                size="sm"
                                aria-label={option.label}
                                input={
                                    <input
                                        type="radio"
                                        name="segment-view"
                                        value={option.label}
                                        checked={view === option.label}
                                        onChange={() => setView(option.label)}
                                    />
                                }
                                icon={<iconify-icon icon={option.icon} />}
                            />
                        ))}
                    </div>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Button group"
                description="Attach buttons by collapsing borders and radius."
            >
                <div className="flex -space-x-px *:first:rounded-l-md *:last:rounded-r-md">
                    <Button color="white" className="ring-1 ring-inset">
                        Years
                    </Button>
                    <Button color="white" className="ring-1 ring-inset">
                        Months
                    </Button>
                    <Button color="white" className="ring-1 ring-inset">
                        Days
                    </Button>
                </div>

                <div className="flex -space-x-px *:first:rounded-l-md *:last:rounded-r-md">
                    <Button color="black">Merge pull request</Button>
                    <Button
                        color="black"
                        className="border-l border-white/20"
                        aria-label="More merge options"
                        icon={<iconify-icon icon="lucide:chevron-down" />}
                    />
                </div>
            </DemoSection>

            <DemoSection
                title="File picker"
                description="A file input as the input prop turns the button into an upload trigger."
            >
                <DemoItem label={files.length ? files.join(", ") : "no file selected"}>
                    <Button
                        color="white"
                        className="rounded-md ring-1 ring-inset"
                        input={
                            <input
                                type="file"
                                name="upload"
                                multiple
                                onChange={(event) =>
                                    setFiles(
                                        Array.from(event.target.files ?? []).map(
                                            (file) => file.name,
                                        ),
                                    )
                                }
                            />
                        }
                        icon={<iconify-icon icon="lucide:upload" />}
                    >
                        Select files
                    </Button>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Copy to clipboard"
                description="ButtonCopy copies its value and passes copied to its icon and tooltip render props for 2 seconds."
            >
                <ButtonCopy
                    copy="composer require elegantly/blade-kit"
                    color="white"
                    className="rounded-md ring-1 ring-inset"
                    icon={(copied) => (
                        <iconify-icon icon={copied ? "lucide:check" : "lucide:clipboard"} />
                    )}
                    tooltip={(copied) => (copied ? "Copied!" : "Copy")}
                >
                    Copy install command
                </ButtonCopy>

                <ButtonCopy
                    copy="sk_test_1234"
                    color="gray"
                    size="sm"
                    className="rounded-md ring-1 ring-inset"
                    aria-label="Copy key"
                    icon={(copied) => (
                        <iconify-icon icon={copied ? "lucide:check" : "lucide:clipboard"} />
                    )}
                    tooltip={(copied) => (copied ? "Copied!" : "Copy key")}
                />
            </DemoSection>

            <DemoSection title="Full width" description="Add w-full and justify-center to stretch.">
                <div className="flex w-full max-w-sm flex-col gap-2">
                    <Button
                        color="black"
                        className="w-full justify-center rounded-md ring-1 ring-inset"
                    >
                        Sign in
                    </Button>
                    <Button
                        color="white"
                        className="w-full justify-center rounded-md ring-1 ring-inset"
                        icon={<iconify-icon icon="logos:google-icon" />}
                    >
                        Continue with Google
                    </Button>
                </div>
            </DemoSection>
        </DemoPage>
    );
}
