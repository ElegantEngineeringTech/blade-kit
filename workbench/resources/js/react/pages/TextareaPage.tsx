import { useState } from "react";
import { Button, Textarea, Tooltip } from "@/react/index";
import DemoItem from "../demo/DemoItem";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const colors = [
    { color: "white", variant: "solid" },
    { color: "gray", variant: "solid" },
    { color: "gray", variant: "light" },
    { color: "black", variant: "solid" },
    { color: "sky", variant: "light" },
    { color: "amber", variant: "light" },
    { color: "white", variant: "elevated" },
    { color: "gray", variant: "elevated" },
    { color: "black", variant: "elevated" },
];
const sizes = ["xs", "sm", "base", "lg", "xl"];
const maxLength = 120;

const toolbar = [
    { icon: "lucide:paperclip", label: "Attach" },
    { icon: "lucide:smile", label: "Emoji" },
    { icon: "lucide:at-sign", label: "Mention" },
];

export default function TextareaPage() {
    const [bio, setBio] = useState("I build things with Laravel and React.");

    const [comment, setComment] = useState("");
    const [comments, setComments] = useState<string[]>([]);

    function submit() {
        if (comment.trim()) {
            setComments([...comments, comment.trim()]);
            setComment("");
        }
    }

    return (
        <DemoPage
            title="Textarea"
            description="A multi-line input, controlled with value and onChange or not. One row by default, with optional auto-sizing (field-sizing: content, with a JS fallback). Password managers are told to ignore it."
            tags={["Textarea"]}
        >
            <DemoSection title="Rows" description="rows defaults to 1.">
                {[1, 3, 5].map((rows) => (
                    <DemoItem key={rows} label={`rows={${rows}}`}>
                        <Textarea
                            color="white"
                            rows={rows}
                            className="w-56 rounded-md ring-1 ring-inset"
                            placeholder="Write something…"
                            aria-label={`${rows} rows`}
                        />
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection
                title="Auto-sized"
                description="Grows with its content. rows has no effect here, so bound the height with min-h-* and max-h-*."
            >
                <DemoItem label="autosized">
                    <Textarea
                        color="white"
                        autosized
                        className="w-64 rounded-md ring-1 ring-inset"
                        placeholder="Type several lines…"
                        aria-label="Autosized"
                    />
                </DemoItem>

                <DemoItem label="autosized + min-h-20 max-h-40">
                    <Textarea
                        color="white"
                        autosized
                        className="max-h-40 min-h-20 w-64 rounded-md ring-1 ring-inset"
                        defaultValue={"Line one\nLine two\nLine three"}
                        aria-label="Autosized with max height"
                    />
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Controlled"
                description="Textarea takes value and onChange like a native textarea."
            >
                <DemoItem label={`${bio.length} / ${maxLength}`}>
                    <Textarea
                        value={bio}
                        onChange={(event) => setBio(event.target.value)}
                        color="white"
                        autosized
                        maxLength={maxLength}
                        className="min-h-16 w-80 rounded-md ring-1 ring-inset"
                        aria-label="Bio"
                    />
                </DemoItem>
            </DemoSection>

            <DemoSection title="Colors">
                {colors.map((item) => (
                    <DemoItem
                        key={`${item.color}-${item.variant}`}
                        label={
                            item.variant !== "solid"
                                ? `${item.color} (${item.variant})`
                                : item.color
                        }
                    >
                        <Textarea
                            color={item.color}
                            variant={item.variant}
                            rows={2}
                            className="w-44 rounded-md ring-1 ring-inset"
                            placeholder="Placeholder"
                            aria-label={`${item.color} ${item.variant} textarea`}
                        />
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection title="Sizes">
                {sizes.map((size) => (
                    <DemoItem key={size} label={size}>
                        <Textarea
                            size={size}
                            color="white"
                            rows={2}
                            className="w-40 rounded-md ring-1 ring-inset"
                            placeholder="Placeholder"
                            aria-label={`${size} textarea`}
                        />
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection title="States">
                <DemoItem label="disabled">
                    <Textarea
                        color="white"
                        rows={2}
                        disabled
                        defaultValue="Disabled"
                        className="w-48 rounded-md ring-1 ring-inset disabled:opacity-50"
                        aria-label="Disabled"
                    />
                </DemoItem>

                <DemoItem label="readonly">
                    <Textarea
                        color="gray"
                        rows={2}
                        readOnly
                        defaultValue="Read only"
                        className="w-48 rounded-md ring-1 ring-inset"
                        aria-label="Read only"
                    />
                </DemoItem>

                <DemoItem label="resize-none">
                    <Textarea
                        color="white"
                        rows={2}
                        className="w-48 resize-none rounded-md ring-1 ring-inset"
                        placeholder="No resize handle"
                        aria-label="Not resizable"
                    />
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Comment box"
                description="A transparent auto-sized textarea inside a custom frame with a toolbar."
            >
                <div className="flex w-full max-w-lg flex-col gap-3">
                    {comments.length > 0 && (
                        <ul className="flex flex-col gap-2 text-sm">
                            {comments.map((item, i) => (
                                <li
                                    key={i}
                                    className="rounded-lg bg-gray-100 px-3 py-2 whitespace-pre-line"
                                >
                                    {item}
                                </li>
                            ))}
                        </ul>
                    )}

                    <form
                        className="w-full rounded-lg bg-white ring-1 ring-gray-200 focus-within:ring-gray-400"
                        onSubmit={(event) => {
                            event.preventDefault();
                            submit();
                        }}
                    >
                        <Textarea
                            value={comment}
                            onChange={(event) => setComment(event.target.value)}
                            color="transparent"
                            autosized
                            className="max-h-60 min-h-16 w-full resize-none outline-none"
                            placeholder="Add a comment…"
                            aria-label="Comment"
                        />

                        <div className="flex items-center justify-between gap-2 p-2">
                            <div className="flex gap-1">
                                {toolbar.map((item) => (
                                    <Tooltip key={item.label} tooltip={item.label}>
                                        {({ trigger }) => (
                                            <Button
                                                {...trigger}
                                                size="sm"
                                                color="transparent"
                                                className="rounded-full text-gray-500 hover:bg-gray-100"
                                                aria-label={item.label}
                                                icon={<iconify-icon icon={item.icon} />}
                                            />
                                        )}
                                    </Tooltip>
                                ))}
                            </div>

                            <Button
                                type="submit"
                                size="sm"
                                color="black"
                                className="rounded-md"
                                disabled={!comment.trim()}
                            >
                                Comment
                            </Button>
                        </div>
                    </form>
                </div>
            </DemoSection>
        </DemoPage>
    );
}
