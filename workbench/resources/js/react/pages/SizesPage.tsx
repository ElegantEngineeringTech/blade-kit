import {
    Alert,
    AlertContent,
    AlertIcon,
    Button,
    ButtonContent,
    ButtonIcon,
    Choice,
    ChoiceContent,
    ChoiceControl,
    ChoiceHelp,
    ChoiceItem,
    ChoiceLabel,
    Input,
    InputGroup,
    InputIcon,
    Radio,
    Select,
    Tag,
    TagContent,
    TagIcon,
    Textarea,
} from "@/react/index";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

/** The height, in px, every component should have at each size. */
const sizes = { "2xs": 24, xs: 28, sm: 32, md: 36, lg: 40, xl: 44 };

export default function SizesPage() {
    return (
        <DemoPage
            title="Sizes"
            description="Every component with a size, side by side. At the same size, they all have the same height."
            tags={["Button", "Tag", "Input", "InputGroup", "Select", "Textarea", "Alert", "Choice"]}
        >
            <DemoSection
                title="Same height"
                description="The blue band is the expected height: a component that is too tall or too short doesn't line up with it."
            >
                <div className="flex w-full flex-col gap-6 overflow-x-auto">
                    {Object.entries(sizes).map(([size, height]) => (
                        <div key={size} className="flex items-center gap-4">
                            <span className="w-20 shrink-0 font-mono text-xs text-gray-500">
                                {size} · {height}px
                            </span>

                            {/* items-start, or the row would stretch the components to the same height */}
                            <div
                                className="flex grow items-start gap-2 bg-sky-200"
                                style={{ height }}
                            >
                                <Button size={size}>
                                    <ButtonContent>Button</ButtonContent>
                                </Button>

                                <Button size={size} aria-label="Add">
                                    <ButtonIcon>
                                        <iconify-icon icon="lucide:plus" />
                                    </ButtonIcon>
                                </Button>

                                <Tag size={size} color="white">
                                    <TagIcon>
                                        <iconify-icon icon="lucide:tag" />
                                    </TagIcon>
                                    <TagContent>Tag</TagContent>
                                </Tag>

                                <Input
                                    size={size}
                                    className="w-24"
                                    placeholder="Input"
                                    aria-label={`${size} input`}
                                />

                                <InputGroup size={size} className="w-28">
                                    <InputIcon>
                                        <iconify-icon icon="lucide:search" />
                                    </InputIcon>
                                    <input
                                        type="text"
                                        placeholder="Group"
                                        aria-label={`${size} input group`}
                                    />
                                </InputGroup>

                                <Select size={size} aria-label={`${size} select`}>
                                    <option>Select</option>
                                </Select>

                                <Textarea
                                    size={size}
                                    color="white"
                                    className="w-24 resize-none"
                                    placeholder="Textarea"
                                    aria-label={`${size} textarea`}
                                />

                                <Alert size={size} color="white">
                                    <AlertIcon>
                                        <iconify-icon icon="lucide:info" />
                                    </AlertIcon>
                                    <AlertContent>Alert</AlertContent>
                                </Alert>

                                <Choice size={size} className="shrink-0 bg-white">
                                    <ChoiceItem>
                                        <ChoiceControl>
                                            <Radio
                                                name={`react-size-choice-${size}`}
                                                defaultChecked
                                            />
                                            <ChoiceContent>
                                                <ChoiceLabel>Choice</ChoiceLabel>
                                                <ChoiceHelp>Help</ChoiceHelp>
                                            </ChoiceContent>
                                        </ChoiceControl>
                                    </ChoiceItem>
                                </Choice>
                            </div>
                        </div>
                    ))}
                </div>
            </DemoSection>
        </DemoPage>
    );
}
