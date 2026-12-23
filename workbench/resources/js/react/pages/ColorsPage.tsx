import {
    Alert,
    AlertContent,
    AlertIcon,
    Badge,
    Button,
    ButtonContent,
    Input,
    InputGroup,
    InputIcon,
    Range,
    RangeInput,
    RangeProgress,
    Select,
    Switch,
    Tag,
    TagContent,
    TagIcon,
    Textarea,
} from "@/react/index";
import DemoMatrix from "../demo/DemoMatrix";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const variants = ["solid", "light", "elevated"];

const accentColors = [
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

export default function ColorsPage() {
    return (
        <DemoPage
            title="Colors"
            description="Every component with a color, side by side. With the same color and variant, they all match."
            tags={[
                "Button",
                "Tag",
                "Input",
                "InputGroup",
                "Select",
                "Textarea",
                "Alert",
                "Badge",
                "Switch",
                "Range",
            ]}
        >
            <DemoSection
                title="Same color"
                className="gap-y-10"
                description="The components touch, so a different background shows as a seam. The second button is a white one with colorChecked. When elevated, text fields have no gradient, on purpose."
            >
                {variants.map((name) => (
                    <DemoMatrix key={name} columns={[name]}>
                        {(color, variant) => (
                            <>
                                <div className="flex">
                                    <Button color={color} variant={variant}>
                                        <ButtonContent>Button</ButtonContent>
                                    </Button>

                                    <Button
                                        tag="label"
                                        color="white"
                                        colorChecked={color}
                                        variantChecked={variant}
                                    >
                                        <input
                                            type="checkbox"
                                            value={`${color}-${variant}`}
                                            defaultChecked
                                        />
                                        <ButtonContent>Checked</ButtonContent>
                                    </Button>

                                    <Tag color={color} variant={variant} size="md">
                                        <TagIcon>
                                            <iconify-icon icon="lucide:tag" />
                                        </TagIcon>
                                        <TagContent>Tag</TagContent>
                                    </Tag>

                                    <Input
                                        color={color}
                                        variant={variant}
                                        className="w-20"
                                        placeholder="Input"
                                        aria-label={`${color} ${variant} input`}
                                    />

                                    <InputGroup color={color} variant={variant} className="w-28">
                                        <InputIcon>
                                            <iconify-icon icon="lucide:search" />
                                        </InputIcon>
                                        <input
                                            type="text"
                                            placeholder="Group"
                                            aria-label={`${color} ${variant} input group`}
                                        />
                                    </InputGroup>

                                    <Select
                                        color={color}
                                        variant={variant}
                                        aria-label={`${color} ${variant} select`}
                                    >
                                        <option>Select</option>
                                    </Select>

                                    <Textarea
                                        color={color}
                                        variant={variant}
                                        className="w-24 resize-none"
                                        placeholder="Textarea"
                                        aria-label={`${color} ${variant} textarea`}
                                    />

                                    <Alert color={color} variant={variant} size="md">
                                        <AlertIcon>
                                            <iconify-icon icon="lucide:info" />
                                        </AlertIcon>
                                        <AlertContent>Alert</AlertContent>
                                    </Alert>
                                </div>

                                <Badge color={color} variant={variant} count={3} />
                            </>
                        )}
                    </DemoMatrix>
                ))}
            </DemoSection>

            <DemoSection
                title="Accent"
                description="Switch and range have no variant: they only use the strong shade of the color. For gray, it is darker than the solid background."
            >
                <DemoMatrix colors={accentColors} columns={["accent"]}>
                    {(color) => (
                        <>
                            <Switch color={color} defaultChecked aria-label={`${color} switch`} />

                            <Range color={color} className="w-48 rounded-full">
                                <RangeInput
                                    defaultValue={60}
                                    className="w-full"
                                    aria-label={`${color} range`}
                                />
                                <RangeProgress />
                            </Range>
                        </>
                    )}
                </DemoMatrix>
            </DemoSection>
        </DemoPage>
    );
}
