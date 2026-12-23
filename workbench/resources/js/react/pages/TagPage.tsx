import { useState } from "react";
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
import DemoMatrix from "../demo/DemoMatrix";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const sizes = ["2xs", "xs", "sm", "md", "lg", "xl"];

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
            description="A compact label for statuses, categories and filters, composed like a button. Size 2xs by default."
            tags={["Tag", "TagIcon", "TagContent"]}
        >
            <DemoSection
                title="Colors"
                description="Every color in every variant. There is no light style for white, black, glass and transparent: they fall back to solid."
            >
                <DemoMatrix>
                    {(color, variant) => (
                        <Tag color={color} variant={variant} className="rounded-md">
                            <TagIcon>
                                <iconify-icon icon="lucide:tag" />
                            </TagIcon>
                            <TagContent>Tag</TagContent>
                        </Tag>
                    )}
                </DemoMatrix>
            </DemoSection>

            <DemoSection title="Sizes">
                {sizes.map((size) => (
                    <DemoItem key={size} label={size}>
                        <Tag size={size} color="sky" variant="light" className="rounded-md">
                            <TagIcon>
                                <iconify-icon icon="lucide:tag" />
                            </TagIcon>
                            <TagContent>Tag</TagContent>
                        </Tag>
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection title="Shapes">
                <Tag color="gray">
                    <TagContent>rounded-none</TagContent>
                </Tag>
                <Tag color="gray" className="rounded">
                    <TagContent>rounded</TagContent>
                </Tag>
                <Tag color="gray" className="rounded-md">
                    <TagContent>rounded-md</TagContent>
                </Tag>
                <Tag color="gray" className="rounded-full">
                    <TagContent>rounded-full</TagContent>
                </Tag>
                <Tag color="white" className="rounded-full ring-1 ring-inset">
                    <TagContent>ring-1</TagContent>
                </Tag>
            </DemoSection>

            <DemoSection
                title="Composition"
                description="Compose TagIcon and TagContent in any order: the tag handles the spacing."
            >
                <DemoItem label="icon + content">
                    <Tag color="emerald" variant="light" className="rounded-full">
                        <TagIcon>
                            <iconify-icon icon="lucide:circle-check" />
                        </TagIcon>
                        <TagContent>Paid</TagContent>
                    </Tag>
                </DemoItem>

                <DemoItem label="content + icon">
                    <Tag color="white" className="rounded-full ring-1 ring-inset">
                        <TagContent>Sort</TagContent>
                        <TagIcon>
                            <iconify-icon icon="lucide:arrow-up-down" />
                        </TagIcon>
                    </Tag>
                </DemoItem>

                <DemoItem label="status dot">
                    <Tag color="white" className="rounded-full ring-1 ring-inset">
                        <TagIcon>
                            <span className="flex size-full items-center justify-center">
                                <span className="size-2 rounded-full bg-emerald-500" />
                            </span>
                        </TagIcon>
                        <TagContent>Online</TagContent>
                    </Tag>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Removable"
                description="A Button directly in the tag sits flush against the edge, ideal for a remove action."
            >
                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <Tag
                            key={tag}
                            color="white"
                            size="xs"
                            className="rounded-full ring-1 ring-inset"
                        >
                            <TagContent>{tag}</TagContent>
                            <Button
                                color="transparent"
                                size="xs"
                                className="rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-900"
                                aria-label={`Remove ${tag}`}
                                onClick={() => remove(tag)}
                            >
                                <ButtonIcon>
                                    <iconify-icon icon="lucide:x" />
                                </ButtonIcon>
                            </Button>
                        </Tag>
                    ))}
                    {!tags.length && (
                        <Button
                            size="xs"
                            color="white"
                            className="rounded-full ring-1 ring-inset"
                            onClick={() => setTags([...initialTags])}
                        >
                            <ButtonContent>Reset</ButtonContent>
                        </Button>
                    )}
                </div>
            </DemoSection>

            <DemoSection
                title="Truncate"
                description="Add truncate to the content to cut a long label with an ellipsis. The tag shrinks to fit its parent."
            >
                <div className="flex w-48 gap-2 rounded-md border border-dashed border-gray-300 p-2">
                    <Tag color="purple" variant="light" className="rounded-md">
                        <TagIcon>
                            <iconify-icon icon="lucide:file" />
                        </TagIcon>
                        <TagContent className="truncate">quarterly-report-final-v3.pdf</TagContent>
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
                    <TagContent>#laravel</TagContent>
                </Tag>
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
                        <TagContent>{filter}</TagContent>
                    </Tag>
                ))}
                <p className="w-full font-mono text-xs text-gray-500">
                    filters: {JSON.stringify(activeFilters)}
                </p>
            </DemoSection>
        </DemoPage>
    );
}
