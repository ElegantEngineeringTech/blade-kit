import { useState } from "react";
import clsx from "clsx";
import { Checkbox, FieldContent, FieldHelp, FieldInline, FieldLabel } from "@/react/index";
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

const notifications = [
    {
        title: "Comments",
        help: "Get notified when someone comments on one of your posts or replies to your comment.",
    },
    { title: "Mentions", help: "Get notified when someone mentions you." },
    { title: "Product updates", help: "A monthly email about new features and improvements." },
];

const fruits = ["Apples", "Bananas", "Cherries"];

/** indeterminate is a DOM property, not an attribute: set it through a ref. */
function indeterminate(value: boolean) {
    return (element: HTMLInputElement | null) => {
        if (element) element.indeterminate = value;
    };
}

/** Adds or removes value from a list of checked values. */
function toggle(list: string[], value: string, checked: boolean) {
    return checked ? [...list, value] : list.filter((item) => item !== value);
}

export default function CheckboxPage() {
    const [enabled, setEnabled] = useState<string[]>(["Comments", "Mentions"]);

    const [selected, setSelected] = useState<string[]>(["Apples"]);
    const all = selected.length === fruits.length;
    const some = selected.length > 0 && !all;

    const [terms, setTerms] = useState(false);

    return (
        <DemoPage
            title="Checkbox"
            description="A native checkbox sized in em, so it follows the surrounding font size and aligns with the first line of text. The checked color is the current text color."
            tags={["Checkbox"]}
        >
            <DemoSection title="States">
                <DemoItem label="unchecked">
                    <Checkbox aria-label="Unchecked" />
                </DemoItem>
                <DemoItem label="checked">
                    <Checkbox defaultChecked aria-label="Checked" />
                </DemoItem>
                <DemoItem label="indeterminate">
                    <Checkbox ref={indeterminate(true)} aria-label="Indeterminate" />
                </DemoItem>
                <DemoItem label="disabled">
                    <Checkbox disabled className="disabled:opacity-50" aria-label="Disabled" />
                </DemoItem>
                <DemoItem label="disabled + checked">
                    <Checkbox
                        disabled
                        defaultChecked
                        className="disabled:opacity-50"
                        aria-label="Disabled and checked"
                    />
                </DemoItem>
            </DemoSection>

            <DemoSection title="Colors" description="Set a text color class on the checkbox.">
                {colors.map((color) => (
                    <DemoItem key={color} label={color}>
                        <Checkbox defaultChecked className={color} aria-label={color} />
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection
                title="Sizes"
                description="Size follows font-size, set on the checkbox or a parent label."
            >
                {sizes.map((size) => (
                    <DemoItem key={size} label={size}>
                        <label className={clsx(size, "flex gap-2")}>
                            <Checkbox defaultChecked />
                            Label
                        </label>
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection title="Shapes">
                <DemoItem label="rounded-none">
                    <Checkbox defaultChecked className="rounded-none" aria-label="Square" />
                </DemoItem>
                <DemoItem label="rounded (default)">
                    <Checkbox defaultChecked aria-label="Rounded" />
                </DemoItem>
                <DemoItem label="rounded-full">
                    <Checkbox defaultChecked className="rounded-full" aria-label="Round" />
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="With description"
                description="The box stays aligned with the first line of a multi-line label. An array in state collects the values of the checked boxes."
            >
                <fieldset className="flex max-w-md flex-col gap-4">
                    <legend className="sr-only">Notifications</legend>
                    {notifications.map((item) => (
                        <label key={item.title} className="flex gap-3">
                            <Checkbox
                                name="notifications[]"
                                value={item.title}
                                checked={enabled.includes(item.title)}
                                onChange={(event) =>
                                    setEnabled(toggle(enabled, item.title, event.target.checked))
                                }
                            />
                            <span>
                                <span className="block font-semibold">{item.title}</span>
                                <span className="block text-sm text-gray-500">{item.help}</span>
                            </span>
                        </label>
                    ))}
                </fieldset>
                <p className="w-full font-mono text-xs text-gray-500">
                    enabled: {JSON.stringify(enabled)}
                </p>
            </DemoSection>

            <DemoSection
                title="Select all"
                description="Drive a whole list from one box: checked is derived from the selection, with indeterminate for a partial selection."
            >
                <div className="flex flex-col gap-2">
                    <label className="flex gap-2 font-semibold">
                        <Checkbox
                            ref={indeterminate(some)}
                            checked={all}
                            onChange={(event) =>
                                setSelected(event.target.checked ? [...fruits] : [])
                            }
                        />
                        Select all
                    </label>
                    {fruits.map((fruit) => (
                        <label key={fruit} className="ml-6 flex gap-2">
                            <Checkbox
                                value={fruit}
                                checked={selected.includes(fruit)}
                                onChange={(event) =>
                                    setSelected(toggle(selected, fruit, event.target.checked))
                                }
                            />
                            {fruit}
                        </label>
                    ))}
                </div>
            </DemoSection>

            <DemoSection
                title="Inline field"
                description="Pair with FieldInline for a label, help text and error in one row."
            >
                <FieldInline className="w-full max-w-md">
                    <FieldContent>
                        <FieldLabel htmlFor="checkbox-terms">Accept the terms</FieldLabel>
                        <FieldHelp>You can withdraw your consent at any time.</FieldHelp>
                    </FieldContent>
                    <Checkbox
                        id="checkbox-terms"
                        checked={terms}
                        onChange={(event) => setTerms(event.target.checked)}
                        className="text-lg"
                    />
                </FieldInline>
            </DemoSection>
        </DemoPage>
    );
}
