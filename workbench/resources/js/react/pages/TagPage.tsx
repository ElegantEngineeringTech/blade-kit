import clsx from "clsx";
import { useState } from "react";
import { Button, Tag, Tooltip } from "@/react/index";
import DemoItem from "../demo/DemoItem";
import DemoMatrix from "../demo/DemoMatrix";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const sizes = ["2xs", "xs", "sm", "base", "lg", "xl"];

const initialTags = ["design", "laravel", "vue", "tailwind"];

const filters = ["Remote", "Full-time", "Part-time", "Internship"];

export default function TagPage() {
    const [tags, setTags] = useState([...initialTags]);

    const remove = (tag: string) => {
        setTags((previous) => previous.filter((item) => item !== tag));
    };

    const [activeFilters, setActiveFilters] = useState<string[]>(["Remote"]);

    const toggleFilter = (filter: string, checked: boolean) => {
        setActiveFilters((previous) =>
            checked ? [...previous, filter] : previous.filter((item) => item !== filter),
        );
    };

    return (
        <DemoPage
            title="Tag"
            description="A compact label for statuses, categories and filters, with optional icons and a trailing button. Size 2xs by default."
            tags={["Tag", "TagIcon"]}
        >
            <DemoSection
                title="Colors"
                description="Every color in every variant. There is no light style for white, black, glass and transparent: they fall back to solid."
            >
                <DemoMatrix>
                    {(color, variant) => (
                        <Tag
                            color={color}
                            variant={variant}
                            className={clsx(
                                "rounded-md",
                                color === "white" && variant !== "elevated" && "ring-1 ring-inset",
                            )}
                            icon={<iconify-icon icon="lucide:tag" />}
                        >
                            Tag
                        </Tag>
                    )}
                </DemoMatrix>
            </DemoSection>

            <DemoSection title="Sizes">
                {sizes.map((size) => (
                    <DemoItem key={size} label={size}>
                        <Tag
                            size={size}
                            color="sky"
                            variant="light"
                            className="rounded-md"
                            icon={<iconify-icon icon="lucide:tag" />}
                        >
                            Tag
                        </Tag>
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection title="Shapes">
                <Tag color="gray">rounded-none</Tag>
                <Tag color="gray" className="rounded">
                    rounded
                </Tag>
                <Tag color="gray" className="rounded-md">
                    rounded-md
                </Tag>
                <Tag color="gray" className="rounded-full">
                    rounded-full
                </Tag>
                <Tag color="white" className="rounded-full ring-1 ring-inset">
                    ring-1
                </Tag>
            </DemoSection>

            <DemoSection
                title="Icons"
                description="icon and iconRight props. offset={false} removes the negative margin around icons."
            >
                <DemoItem label="icon">
                    <Tag
                        color="emerald"
                        variant="light"
                        className="rounded-full"
                        icon={<iconify-icon icon="lucide:circle-check" />}
                    >
                        Paid
                    </Tag>
                </DemoItem>

                <DemoItem label="iconRight">
                    <Tag
                        color="white"
                        className="rounded-full ring-1 ring-inset"
                        iconRight={<iconify-icon icon="lucide:arrow-up-down" />}
                    >
                        Sort
                    </Tag>
                </DemoItem>

                <DemoItem label="status dot">
                    <Tag
                        color="white"
                        className="rounded-full ring-1 ring-inset"
                        icon={
                            <span className="flex size-full items-center justify-center">
                                <span className="size-2 rounded-full bg-emerald-500" />
                            </span>
                        }
                    >
                        Online
                    </Tag>
                </DemoItem>

                <DemoItem label="offset={false}">
                    <Tag
                        color="emerald"
                        variant="light"
                        offset={false}
                        className="rounded-full"
                        icon={<iconify-icon icon="lucide:circle-check" />}
                    >
                        Paid
                    </Tag>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Removable"
                description="The button prop sits flush against the edge, ideal for a remove action."
            >
                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <Tag
                            key={tag}
                            color="white"
                            size="xs"
                            className="rounded-full ring-1 ring-inset"
                            button={
                                <Button
                                    color="transparent"
                                    size="xs"
                                    className="rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-900"
                                    aria-label={`Remove ${tag}`}
                                    onClick={() => remove(tag)}
                                    icon={<iconify-icon icon="lucide:x" />}
                                />
                            }
                        >
                            {tag}
                        </Tag>
                    ))}
                    {!tags.length && (
                        <Button
                            size="xs"
                            color="white"
                            className="rounded-full ring-1 ring-inset"
                            onClick={() => setTags([...initialTags])}
                        >
                            Reset
                        </Button>
                    )}
                </div>
            </DemoSection>

            <DemoSection
                title="Truncate"
                description="truncate lets a long label shrink with an ellipsis inside a constrained width."
            >
                <div className="flex w-48 gap-2 rounded-md border border-dashed border-gray-300 p-2">
                    <Tag
                        color="purple"
                        variant="light"
                        truncate
                        className="min-w-0 rounded-md"
                        icon={<iconify-icon icon="lucide:file" />}
                    >
                        quarterly-report-final-v3.pdf
                    </Tag>
                </div>
            </DemoSection>

            <DemoSection
                title="Links and tooltip"
                description="tag renders any element; wrap it in a Tooltip for a hover label."
            >
                <Tag
                    tag="a"
                    href="#links-and-tooltip"
                    color="sky"
                    variant="light"
                    className="rounded-md hover:underline"
                >
                    #laravel
                </Tag>
                <Tooltip tooltip="Waiting for review since 2 days">
                    {({ trigger }) => (
                        <Tag
                            {...trigger}
                            tabIndex={0}
                            color="amber"
                            variant="light"
                            className="rounded-md"
                            icon={<iconify-icon icon="lucide:clock" />}
                        >
                            Pending
                        </Tag>
                    )}
                </Tooltip>
            </DemoSection>

            <DemoSection
                title="Filter chips"
                description="Tags with a checkbox inside make toggleable filters."
            >
                {filters.map((filter) => (
                    <Tag
                        key={filter}
                        tag="label"
                        color="white"
                        size="sm"
                        className="cursor-pointer rounded-full ring-1 ring-inset has-checked:bg-black has-checked:text-white has-checked:ring-black"
                    >
                        <input
                            type="checkbox"
                            className="sr-only"
                            name="tag-filters[]"
                            value={filter}
                            checked={activeFilters.includes(filter)}
                            onChange={(event) => toggleFilter(filter, event.target.checked)}
                        />
                        {filter}
                    </Tag>
                ))}
                <p className="w-full font-mono text-xs text-gray-500">
                    filters: {JSON.stringify(activeFilters)}
                </p>
            </DemoSection>
        </DemoPage>
    );
}
