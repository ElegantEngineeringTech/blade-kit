import { useState } from "react";
import {
    Button,
    ButtonBadge,
    ButtonContent,
    ButtonCopy,
    ButtonIcon,
    ButtonLoader,
    Tag,
    TagContent,
    Tooltip,
} from "@/react/index";
import DemoItem from "../demo/DemoItem";
import DemoMatrix from "../demo/DemoMatrix";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const sizes = ["2xs", "xs", "sm", "md", "lg", "xl"];

const formatting = [
    { icon: "lucide:bold", label: "Bold (⌘B)" },
    { icon: "lucide:italic", label: "Italic (⌘I)" },
    { icon: "lucide:underline", label: "Underline (⌘U)" },
];

const formatOptions = ["Bold", "Italic", "Underline"];
const sizeOptions = ["S", "M", "L", "XL"];
const checkedColors = [
    "white",
    "black",
    "gray",
    "sky",
    "emerald",
    "rose",
    "purple",
    "yellow",
    "amber",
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
            description="Buttons, links, toggles and file pickers sharing one API. Radius and ring are left to you through utility classes, except on white and elevated, which have their own ring."
            tags={[
                "Button",
                "ButtonIcon",
                "ButtonContent",
                "ButtonBadge",
                "ButtonLoader",
                "ButtonCopy",
            ]}
        >
            <DemoSection
                title="Colors"
                description="Every color in every variant. There is no light style for white, black, glass and transparent: they fall back to solid."
            >
                <DemoMatrix>
                    {(color, variant) => (
                        <Button color={color} variant={variant} className="rounded-md">
                            <ButtonContent>Button</ButtonContent>
                        </Button>
                    )}
                </DemoMatrix>
            </DemoSection>

            <DemoSection title="Sizes" description="Controls padding, font size and icon size.">
                {sizes.map((s) => (
                    <DemoItem key={s} label={s}>
                        <Button size={s} color="white" className="rounded-md ring-1 ring-inset">
                            <ButtonIcon>
                                <iconify-icon icon="lucide:sparkles" />
                            </ButtonIcon>
                            <ButtonContent>Button</ButtonContent>
                        </Button>
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection
                title="Shapes"
                description="Shape is pure utility classes: radius, ring and shadow."
            >
                <Button color="black">
                    <ButtonContent>rounded-none</ButtonContent>
                </Button>
                <Button color="black" className="rounded">
                    <ButtonContent>rounded</ButtonContent>
                </Button>
                <Button color="black" className="rounded-lg">
                    <ButtonContent>rounded-lg</ButtonContent>
                </Button>
                <Button color="black" className="rounded-full">
                    <ButtonContent>rounded-full</ButtonContent>
                </Button>
                <Button color="white" className="rounded-md ring-1 ring-inset">
                    <ButtonContent>ring-1</ButtonContent>
                </Button>
                <Button color="white" className="rounded-md shadow-sm ring-1 ring-inset">
                    <ButtonContent>shadow-sm</ButtonContent>
                </Button>
                <Button color="sky" className="rounded-md shadow-lg">
                    <ButtonContent>colored shadow</ButtonContent>
                </Button>
            </DemoSection>

            <DemoSection
                title="Composition"
                description="Compose ButtonIcon, ButtonContent and tags in any order: the button handles the spacing. With only an icon, it is square."
            >
                <DemoItem label="icon + content">
                    <Button color="white" className="rounded-md ring-1 ring-inset">
                        <ButtonIcon>
                            <iconify-icon icon="lucide:download" />
                        </ButtonIcon>
                        <ButtonContent>Download</ButtonContent>
                    </Button>
                </DemoItem>

                <DemoItem label="content + icon">
                    <Button color="white" className="rounded-md ring-1 ring-inset">
                        <ButtonContent>Continue</ButtonContent>
                        <ButtonIcon>
                            <iconify-icon icon="lucide:arrow-right" />
                        </ButtonIcon>
                    </Button>
                </DemoItem>

                <DemoItem label="icon + content + icon">
                    <Button color="white" className="rounded-md ring-1 ring-inset">
                        <ButtonIcon>
                            <iconify-icon icon="lucide:globe" />
                        </ButtonIcon>
                        <ButtonContent>English</ButtonContent>
                        <ButtonIcon>
                            <iconify-icon icon="lucide:chevrons-up-down" />
                        </ButtonIcon>
                    </Button>
                </DemoItem>

                <DemoItem label="icon only">
                    <Button
                        color="white"
                        className="rounded-md ring-1 ring-inset"
                        aria-label="Edit"
                    >
                        <ButtonIcon>
                            <iconify-icon icon="lucide:pencil" />
                        </ButtonIcon>
                    </Button>
                </DemoItem>

                <DemoItem label="icon only, round">
                    <Button color="black" className="rounded-full" aria-label="Add">
                        <ButtonIcon>
                            <iconify-icon icon="lucide:plus" />
                        </ButtonIcon>
                    </Button>
                </DemoItem>

                <DemoItem label="icon + content + tag">
                    <Button color="white" className="rounded-md ring-1 ring-inset">
                        <ButtonIcon>
                            <iconify-icon icon="lucide:inbox" />
                        </ButtonIcon>
                        <ButtonContent>Inbox</ButtonContent>
                        <Tag color="sky" variant="light" className="rounded-full">
                            <TagContent>12</TagContent>
                        </Tag>
                    </Button>
                </DemoItem>

                <DemoItem label='content className="truncate"'>
                    <Button color="white" className="w-44 rounded-md ring-1 ring-inset">
                        <ButtonIcon>
                            <iconify-icon icon="lucide:file" />
                        </ButtonIcon>
                        <ButtonContent className="truncate">
                            quarterly-report-2026.pdf
                        </ButtonContent>
                        <ButtonIcon>
                            <iconify-icon icon="lucide:x" />
                        </ButtonIcon>
                    </Button>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Badge"
                description="Put ButtonBadge in the icon to pin it there, or in the button to pin it to the corner. It is hidden when the count is 0."
            >
                <DemoItem label="dot">
                    <Button
                        color="white"
                        className="rounded-full ring-1 ring-inset"
                        aria-label="Notifications"
                    >
                        <ButtonIcon>
                            <iconify-icon icon="lucide:bell" />
                            <ButtonBadge count={1} />
                        </ButtonIcon>
                    </Button>
                </DemoItem>

                <DemoItem label="count on icon">
                    <Button
                        color="white"
                        size="lg"
                        className="rounded-full ring-1 ring-inset"
                        aria-label="Cart"
                    >
                        <ButtonIcon>
                            <iconify-icon icon="lucide:shopping-bag" />
                            <ButtonBadge count={4} />
                        </ButtonIcon>
                    </Button>
                </DemoItem>

                <DemoItem label="count on the corner">
                    <Button color="white" className="rounded-md ring-1 ring-inset">
                        <ButtonContent>Messages</ButtonContent>
                        <ButtonBadge count={12} />
                    </Button>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Disabled"
                description="The disabled prop: dimmed, not clickable, not-allowed cursor."
            >
                <Button color="black" disabled className="rounded-md">
                    <ButtonContent>black</ButtonContent>
                </Button>
                <Button color="white" disabled className="rounded-md ring-1 ring-inset">
                    <ButtonContent>white</ButtonContent>
                </Button>
                <Button color="sky" disabled className="rounded-md">
                    <ButtonContent>sky</ButtonContent>
                </Button>
                <Button color="rose" variant="light" disabled className="rounded-md">
                    <ButtonContent>rose (light)</ButtonContent>
                </Button>
            </DemoSection>

            <DemoSection
                title="Loading"
                description="The loading prop swaps the content for a spinner while keeping the width, and sets aria-busy."
            >
                <DemoItem label="loading">
                    <Button color="black" className="rounded-md" loading>
                        <ButtonContent>Save changes</ButtonContent>
                    </Button>
                </DemoItem>

                <DemoItem label="ButtonLoader">
                    <Button color="white" className="rounded-md ring-1 ring-inset" loading>
                        <ButtonContent>Save changes</ButtonContent>
                        <ButtonLoader>Saving…</ButtonLoader>
                    </Button>
                </DemoItem>

                <DemoItem label="click to toggle">
                    <Button color="emerald" className="rounded-md" loading={sending} onClick={send}>
                        <ButtonIcon>
                            <iconify-icon icon="lucide:send" />
                        </ButtonIcon>
                        <ButtonContent>Send</ButtonContent>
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
                    >
                        <ButtonContent>Read the docs</ButtonContent>
                        <ButtonIcon>
                            <iconify-icon icon="lucide:arrow-up-right" />
                        </ButtonIcon>
                    </Button>
                </DemoItem>

                <DemoItem label='download="invoice.txt"'>
                    <Button
                        tag="a"
                        href="data:text/plain,Invoice"
                        download="invoice.txt"
                        color="white"
                        className="rounded-md ring-1 ring-inset"
                    >
                        <ButtonIcon>
                            <iconify-icon icon="lucide:file-down" />
                        </ButtonIcon>
                        <ButtonContent>Invoice</ButtonContent>
                    </Button>
                </DemoItem>

                <DemoItem label='type="submit"'>
                    <form onSubmit={(event) => event.preventDefault()}>
                        <Button type="submit" color="black" className="rounded-md">
                            <ButtonContent>Submit</ButtonContent>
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
                            >
                                <ButtonIcon>
                                    <iconify-icon icon={item.icon} />
                                </ButtonIcon>
                            </Button>
                        )}
                    </Tooltip>
                ))}
            </DemoSection>

            <DemoSection
                title="Toggle buttons"
                description='Use tag="label" and put a checkbox or radio inside: colorChecked / variantChecked style the checked state. checked and onChange go on the input.'
            >
                <DemoItem label={`checkbox: ${formats.join(", ") || "none"}`}>
                    <div className="flex gap-2">
                        {formatOptions.map((option) => (
                            <Button
                                key={option}
                                tag="label"
                                color="white"
                                colorChecked="black"
                                className="rounded-md ring-1 ring-inset"
                            >
                                <input
                                    type="checkbox"
                                    value={option}
                                    checked={formats.includes(option)}
                                    onChange={(event) => {
                                        const checked = event.target.checked;
                                        setFormats((previous) =>
                                            checked
                                                ? [...previous, option]
                                                : previous.filter((format) => format !== option),
                                        );
                                    }}
                                />
                                <ButtonContent>{option}</ButtonContent>
                            </Button>
                        ))}
                    </div>
                </DemoItem>

                <DemoItem label={`radio: ${size}`}>
                    <div className="flex gap-2">
                        {sizeOptions.map((option) => (
                            <Button
                                key={option}
                                tag="label"
                                color="white"
                                colorChecked="black"
                                className="rounded-md ring-1 ring-inset"
                            >
                                <input
                                    type="radio"
                                    name="button-radio"
                                    value={option}
                                    checked={size === option}
                                    onChange={() => setSize(option)}
                                />
                                <ButtonContent>{option}</ButtonContent>
                            </Button>
                        ))}
                    </div>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Checked colors"
                description="Every colorChecked in every variantChecked. Click to compare with the unchecked state. There is no light style for white and black: they fall back to solid."
            >
                <DemoMatrix colors={checkedColors}>
                    {(color, variant) => (
                        <Button
                            tag="label"
                            color="white"
                            colorChecked={color}
                            variantChecked={variant}
                            className="rounded-md"
                        >
                            <input type="checkbox" value={`${color}-${variant}`} defaultChecked />
                            <ButtonContent>Button</ButtonContent>
                        </Button>
                    )}
                </DemoMatrix>
            </DemoSection>

            <DemoSection title="Segmented control" description="Radio buttons on a tinted track.">
                <DemoItem label={period}>
                    <div className="flex rounded-lg bg-gray-100 p-1 *:rounded-md *:has-checked:shadow-sm">
                        {periods.map((option) => (
                            <Button
                                key={option}
                                tag="label"
                                color="transparent"
                                colorChecked="white"
                                className="not-has-checked:text-gray-500 hover:text-gray-900"
                            >
                                <input
                                    type="radio"
                                    name="segment"
                                    value={option}
                                    checked={period === option}
                                    onChange={() => setPeriod(option)}
                                />
                                <ButtonContent>{option}</ButtonContent>
                            </Button>
                        ))}
                    </div>
                </DemoItem>

                <DemoItem label={view}>
                    <div className="flex rounded-full bg-gray-100 p-1 *:rounded-full">
                        {views.map((option) => (
                            <Button
                                key={option.label}
                                tag="label"
                                color="transparent"
                                colorChecked="black"
                                size="sm"
                                aria-label={option.label}
                            >
                                <input
                                    type="radio"
                                    name="segment-view"
                                    value={option.label}
                                    checked={view === option.label}
                                    onChange={() => setView(option.label)}
                                />
                                <ButtonIcon>
                                    <iconify-icon icon={option.icon} />
                                </ButtonIcon>
                            </Button>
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
                        <ButtonContent>Years</ButtonContent>
                    </Button>
                    <Button color="white" className="ring-1 ring-inset">
                        <ButtonContent>Months</ButtonContent>
                    </Button>
                    <Button color="white" className="ring-1 ring-inset">
                        <ButtonContent>Days</ButtonContent>
                    </Button>
                </div>

                <div className="flex -space-x-px *:first:rounded-l-md *:last:rounded-r-md">
                    <Button color="black">
                        <ButtonContent>Merge pull request</ButtonContent>
                    </Button>
                    <Button
                        color="black"
                        className="border-l border-white/20"
                        aria-label="More merge options"
                    >
                        <ButtonIcon>
                            <iconify-icon icon="lucide:chevron-down" />
                        </ButtonIcon>
                    </Button>
                </div>
            </DemoSection>

            <DemoSection
                title="File picker"
                description='With tag="label", a file input inside turns the button into an upload trigger.'
            >
                <DemoItem label={files.length ? files.join(", ") : "no file selected"}>
                    <Button tag="label" color="white" className="rounded-md ring-1 ring-inset">
                        <input
                            type="file"
                            name="upload"
                            multiple
                            onChange={(event) =>
                                setFiles(
                                    Array.from(event.target.files ?? []).map((file) => file.name),
                                )
                            }
                        />
                        <ButtonIcon>
                            <iconify-icon icon="lucide:upload" />
                        </ButtonIcon>
                        <ButtonContent>Select files</ButtonContent>
                    </Button>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Copy to clipboard"
                description="ButtonCopy copies its value and passes copied to its children and tooltip functions for 2 seconds."
            >
                <ButtonCopy
                    copy="composer require elegantly/blade-kit"
                    color="white"
                    className="rounded-md ring-1 ring-inset"
                    tooltip={(copied) => (copied ? "Copied!" : "Copy")}
                >
                    {({ copied }) => (
                        <>
                            <ButtonIcon>
                                <iconify-icon icon={copied ? "lucide:check" : "lucide:clipboard"} />
                            </ButtonIcon>
                            <ButtonContent>Copy install command</ButtonContent>
                        </>
                    )}
                </ButtonCopy>

                <ButtonCopy
                    copy="sk_test_1234"
                    color="gray"
                    size="sm"
                    className="rounded-md"
                    aria-label="Copy key"
                    tooltip={(copied) => (copied ? "Copied!" : "Copy key")}
                >
                    {({ copied }) => (
                        <ButtonIcon>
                            <iconify-icon icon={copied ? "lucide:check" : "lucide:clipboard"} />
                        </ButtonIcon>
                    )}
                </ButtonCopy>
            </DemoSection>

            <DemoSection
                title="Full width"
                description="Add w-full to stretch, then justify-center to center the content or ml-auto on the icon to push it to the right."
            >
                <div className="flex w-full max-w-sm flex-col gap-2">
                    <Button color="black" className="w-full justify-center rounded-md">
                        <ButtonContent>Sign in</ButtonContent>
                    </Button>
                    <Button
                        color="white"
                        className="w-full justify-center rounded-md ring-1 ring-inset"
                    >
                        <ButtonIcon>
                            <iconify-icon icon="logos:google-icon" />
                        </ButtonIcon>
                        <ButtonContent>Continue with Google</ButtonContent>
                    </Button>
                    <Button color="white" className="w-full rounded-md ring-1 ring-inset">
                        <ButtonContent>View all orders</ButtonContent>
                        <ButtonIcon className="ml-auto">
                            <iconify-icon icon="lucide:arrow-right" />
                        </ButtonIcon>
                    </Button>
                </div>
            </DemoSection>
        </DemoPage>
    );
}
