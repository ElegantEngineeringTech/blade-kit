import { useState } from "react";
import {
    Button,
    ButtonContent,
    ButtonIcon,
    Input,
    InputGroup,
    InputIcon,
    Select,
    Tag,
    TagContent,
} from "@/react/index";
import DemoItem from "../demo/DemoItem";
import DemoMatrix from "../demo/DemoMatrix";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const sizes = ["2xs", "xs", "sm", "md", "lg", "xl"];

export default function InputPage() {
    const [name, setName] = useState("");
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [search, setSearch] = useState("");

    return (
        <DemoPage
            title="Input"
            description="Input is a bare styled input. InputGroup is a group: put your own input in it, with icons, tags, buttons or text around it."
            tags={["Input", "InputGroup", "InputIcon"]}
        >
            <DemoSection
                title="Base input"
                description="A single element. Every extra prop lands on the input itself."
            >
                <Input
                    className="w-64 rounded-md ring-1 ring-inset"
                    placeholder="Your name"
                    aria-label="Your name"
                />
            </DemoSection>

            <DemoSection
                title="Colors"
                description="white by default. The color also tints the placeholder and the icon. There is no light style for white, black, glass and transparent: they fall back to solid."
            >
                <DemoMatrix>
                    {(color, variant) => (
                        <InputGroup
                            color={color}
                            variant={variant}
                            className="w-full min-w-40 rounded-md"
                        >
                            <InputIcon>
                                <iconify-icon icon="lucide:search" />
                            </InputIcon>
                            <input
                                type="text"
                                placeholder="Placeholder"
                                aria-label={`${color} ${variant} input`}
                            />
                        </InputGroup>
                    )}
                </DemoMatrix>
            </DemoSection>

            <DemoSection title="Sizes">
                {sizes.map((size) => (
                    <DemoItem key={size} label={size}>
                        <Input
                            size={size}
                            className="w-40 rounded-md ring-1 ring-inset"
                            placeholder="Placeholder"
                            aria-label={`${size} input`}
                        />
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection
                title="Controlled"
                description="Input takes value and onChange. Without them, defaultValue sets the initial value."
            >
                <DemoItem label={`value: ${JSON.stringify(name)}`}>
                    <Input
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        className="w-64 rounded-md ring-1 ring-inset"
                        placeholder="Type something"
                        aria-label="Name"
                    />
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Icons"
                description="Place InputIcon before or after the input; the group handles the spacing, and clicking an icon focuses the input."
            >
                <DemoItem label="leading">
                    <InputGroup className="w-60 rounded-md ring-1 ring-inset">
                        <InputIcon>
                            <iconify-icon icon="lucide:mail" />
                        </InputIcon>
                        <input type="email" placeholder="you@example.com" aria-label="Email" />
                    </InputGroup>
                </DemoItem>

                <DemoItem label="trailing">
                    <InputGroup className="w-60 rounded-md ring-1 ring-inset">
                        <input type="text" placeholder="Pick a date" aria-label="Date" />
                        <InputIcon>
                            <iconify-icon icon="lucide:calendar" />
                        </InputIcon>
                    </InputGroup>
                </DemoItem>

                <DemoItem label="both">
                    <InputGroup className="w-60 rounded-md ring-1 ring-inset">
                        <InputIcon>
                            <iconify-icon icon="lucide:search" />
                        </InputIcon>
                        <input type="search" placeholder="Search" aria-label="Search" />
                        <InputIcon>
                            <iconify-icon icon="lucide:sliders-horizontal" />
                        </InputIcon>
                    </InputGroup>
                </DemoItem>
            </DemoSection>

            <DemoSection title="Icon sizes" description="Icons scale with the size prop.">
                {sizes.map((size) => (
                    <DemoItem key={size} label={size}>
                        <InputGroup size={size} className="w-44 rounded-md ring-1 ring-inset">
                            <InputIcon>
                                <iconify-icon icon="lucide:search" />
                            </InputIcon>
                            <input
                                type="search"
                                placeholder="Search"
                                aria-label={`${size} search`}
                            />
                        </InputGroup>
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection
                title="Add-ons"
                description="Put tags, buttons, selects or shortcuts directly before or after the input."
            >
                <DemoItem label="tag">
                    <InputGroup className="w-60 rounded-md ring-1 ring-inset">
                        <Tag size="sm" color="gray" className="rounded">
                            <TagContent>EUR</TagContent>
                        </Tag>
                        <input type="number" placeholder="0.00" aria-label="Amount" />
                    </InputGroup>
                </DemoItem>

                <DemoItem label="text">
                    <InputGroup className="w-64 rounded-md ring-1 ring-inset">
                        <span className="border-r border-gray-200 py-2 pr-2 pl-3 text-gray-500">
                            https://
                        </span>
                        <input type="text" placeholder="example.com" aria-label="Website" />
                    </InputGroup>
                </DemoItem>

                <DemoItem label="select">
                    <InputGroup className="w-72 rounded-md ring-1 ring-inset">
                        <Select
                            defaultValue="🇫🇷 +33"
                            color="transparent"
                            size="sm"
                            className="rounded"
                            aria-label="Country code"
                        >
                            <option>🇫🇷 +33</option>
                            <option>🇩🇪 +49</option>
                            <option>🇬🇧 +44</option>
                        </Select>
                        <input type="tel" placeholder="6 12 34 56 78" aria-label="Phone number" />
                    </InputGroup>
                </DemoItem>

                <DemoItem label="button">
                    <InputGroup className="w-72 rounded-md ring-1 ring-inset">
                        <InputIcon>
                            <iconify-icon icon="lucide:sparkle" />
                        </InputIcon>
                        <input type="text" placeholder="Ask anything" aria-label="Prompt" />
                        <Button size="sm" color="black" className="rounded">
                            <ButtonContent>Ask</ButtonContent>
                            <ButtonIcon>
                                <iconify-icon icon="lucide:arrow-right" />
                            </ButtonIcon>
                        </Button>
                    </InputGroup>
                </DemoItem>

                <DemoItem label="shortcut">
                    <InputGroup color="gray" className="w-60 rounded-md">
                        <InputIcon>
                            <iconify-icon icon="lucide:search" />
                        </InputIcon>
                        <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            type="search"
                            placeholder="Search docs"
                            aria-label="Search docs"
                        />
                        {!search && (
                            <Tag color="white" className="rounded font-mono ring-1 ring-inset">
                                <TagContent>⌘K</TagContent>
                            </Tag>
                        )}
                    </InputGroup>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Password"
                description="Combine an end button with state to toggle visibility."
            >
                <InputGroup className="w-64 rounded-md ring-1 ring-inset">
                    <InputIcon>
                        <iconify-icon icon="lucide:lock" />
                    </InputIcon>
                    <input
                        type={passwordVisible ? "text" : "password"}
                        defaultValue="hunter2"
                        aria-label="Password"
                    />
                    <Button
                        size="sm"
                        color="transparent"
                        className="rounded text-gray-500 hover:text-gray-900"
                        aria-label={passwordVisible ? "Hide password" : "Show password"}
                        onClick={() => setPasswordVisible(!passwordVisible)}
                    >
                        <ButtonIcon>
                            <iconify-icon
                                icon={passwordVisible ? "lucide:eye-off" : "lucide:eye"}
                            />
                        </ButtonIcon>
                    </Button>
                </InputGroup>
            </DemoSection>

            <DemoSection title="States">
                <DemoItem label="focus (click me)">
                    <Input
                        className="w-48 rounded-md ring-1 ring-inset"
                        placeholder="Focus me"
                        aria-label="Focus example"
                    />
                </DemoItem>

                <DemoItem label="disabled">
                    <Input
                        disabled
                        className="w-48 rounded-md ring-1 ring-inset disabled:opacity-50"
                        defaultValue="Disabled"
                        aria-label="Disabled"
                    />
                </DemoItem>

                <DemoItem label="readonly">
                    <Input
                        color="gray"
                        readOnly
                        className="w-48 rounded-md"
                        defaultValue="Read only"
                        aria-label="Read only"
                    />
                </DemoItem>

                <DemoItem label="invalid">
                    <Input
                        aria-invalid="true"
                        className="w-48 rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500"
                        defaultValue="not-an-email"
                        aria-label="Invalid"
                    />
                </DemoItem>
            </DemoSection>

            <DemoSection title="Shapes">
                <Input
                    className="w-48 ring-1 ring-inset"
                    placeholder="rounded-none"
                    aria-label="Square"
                />
                <Input
                    className="w-48 rounded-lg ring-1 ring-inset"
                    placeholder="rounded-lg"
                    aria-label="Rounded"
                />
                <InputGroup color="gray" className="w-56 rounded-full">
                    <InputIcon>
                        <iconify-icon icon="lucide:search" />
                    </InputIcon>
                    <input type="search" placeholder="rounded-full" aria-label="Pill search" />
                </InputGroup>
                <Input
                    className="w-48 border-b-2 ring-0 focus:border-black"
                    placeholder="underline"
                    aria-label="Underline"
                />
            </DemoSection>
        </DemoPage>
    );
}
