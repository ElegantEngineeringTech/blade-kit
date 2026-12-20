import { useState } from "react";
import { Button, Input, InputGroup, InputIcon, Select, Tag } from "@/react/index";
import DemoItem from "../demo/DemoItem";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const colors = [
    { color: "white", variant: "solid" },
    { color: "gray", variant: "solid" },
    { color: "gray", variant: "light" },
    { color: "black", variant: "solid" },
    { color: "sky", variant: "light" },
    { color: "emerald", variant: "light" },
    { color: "rose", variant: "light" },
    { color: "white", variant: "elevated" },
    { color: "gray", variant: "elevated" },
    { color: "black", variant: "elevated" },
    { color: "transparent", variant: "solid" },
];
const sizes = ["2xs", "xs", "sm", "base", "lg", "xl"];
const iconSizes = ["xs", "sm", "base", "lg", "xl"];

export default function InputPage() {
    const [name, setName] = useState("");
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [search, setSearch] = useState("");

    return (
        <DemoPage
            title="Input"
            description="Input is a bare styled input. InputGroup wraps your own input with icons and start/end add-ons; InputIcon positions an icon inside it."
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

            <DemoSection title="Colors" description="white by default.">
                {colors.map((item) => (
                    <DemoItem
                        key={`${item.color}-${item.variant}`}
                        label={
                            item.variant !== "solid"
                                ? `${item.color} (${item.variant})`
                                : item.color
                        }
                    >
                        <Input
                            color={item.color}
                            variant={item.variant}
                            className="w-44 rounded-md ring-1 ring-inset"
                            placeholder="Placeholder"
                            aria-label={`${item.color} ${item.variant} input`}
                        />
                    </DemoItem>
                ))}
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
                description="Place InputIcon before or after the input; padding adjusts automatically. The icon and iconRight props do the same."
            >
                <DemoItem label="leading">
                    <InputGroup className="w-60 items-center rounded-md ring-1 ring-inset">
                        <InputIcon>
                            <iconify-icon icon="lucide:mail" />
                        </InputIcon>
                        <input type="email" placeholder="you@example.com" aria-label="Email" />
                    </InputGroup>
                </DemoItem>

                <DemoItem label="trailing">
                    <InputGroup className="w-60 items-center rounded-md ring-1 ring-inset">
                        <input type="text" placeholder="Pick a date" aria-label="Date" />
                        <InputIcon>
                            <iconify-icon icon="lucide:calendar" />
                        </InputIcon>
                    </InputGroup>
                </DemoItem>

                <DemoItem label="icon + iconRight">
                    <InputGroup
                        className="w-60 items-center rounded-md ring-1 ring-inset"
                        icon={<iconify-icon icon="lucide:search" />}
                        iconRight={<iconify-icon icon="lucide:sliders-horizontal" />}
                    >
                        <input type="search" placeholder="Search" aria-label="Search" />
                    </InputGroup>
                </DemoItem>
            </DemoSection>

            <DemoSection title="Icon sizes" description="Icons scale with the size prop.">
                {iconSizes.map((size) => (
                    <DemoItem key={size} label={size}>
                        <InputGroup
                            size={size}
                            className="w-44 items-center rounded-md ring-1 ring-inset"
                        >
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
                title="Start and end add-ons"
                description="The start and end props sit outside the text area: tags, buttons, selects, shortcuts."
            >
                <DemoItem label="start: tag">
                    <InputGroup
                        className="w-60 items-center rounded-md ring-1 ring-inset"
                        start={
                            <Tag size="sm" color="gray" className="ml-1 rounded">
                                EUR
                            </Tag>
                        }
                    >
                        <input type="number" placeholder="0.00" aria-label="Amount" />
                    </InputGroup>
                </DemoItem>

                <DemoItem label="start: text">
                    <InputGroup
                        className="w-64 items-center rounded-md ring-1 ring-inset"
                        start={
                            <span className="border-r border-gray-200 py-2 pr-2 pl-3 text-gray-500">
                                https://
                            </span>
                        }
                    >
                        <input type="text" placeholder="example.com" aria-label="Website" />
                    </InputGroup>
                </DemoItem>

                <DemoItem label="start: select">
                    <InputGroup
                        className="w-72 items-center rounded-md ring-1 ring-inset"
                        start={
                            <Select
                                defaultValue="🇫🇷 +33"
                                color="transparent"
                                size="sm"
                                className="ml-1 rounded"
                                aria-label="Country code"
                            >
                                <option>🇫🇷 +33</option>
                                <option>🇩🇪 +49</option>
                                <option>🇬🇧 +44</option>
                            </Select>
                        }
                    >
                        <input type="tel" placeholder="6 12 34 56 78" aria-label="Phone number" />
                    </InputGroup>
                </DemoItem>

                <DemoItem label="end: button">
                    <InputGroup
                        className="w-72 items-center rounded-md ring-1 ring-inset"
                        end={
                            <Button
                                size="sm"
                                color="black"
                                className="mr-1 rounded"
                                iconRight={<iconify-icon icon="lucide:arrow-right" />}
                            >
                                Ask
                            </Button>
                        }
                    >
                        <InputIcon>
                            <iconify-icon icon="lucide:sparkle" />
                        </InputIcon>
                        <input type="text" placeholder="Ask anything" aria-label="Prompt" />
                    </InputGroup>
                </DemoItem>

                <DemoItem label="end: shortcut">
                    <InputGroup
                        color="gray"
                        className="w-60 items-center rounded-md ring-1 ring-inset"
                        end={
                            !search && (
                                <Tag
                                    color="white"
                                    className="mr-2 rounded font-mono ring-1 ring-inset"
                                >
                                    ⌘K
                                </Tag>
                            )
                        }
                    >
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
                    </InputGroup>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Password"
                description="Combine an end button with state to toggle visibility."
            >
                <InputGroup
                    className="w-64 items-center rounded-md ring-1 ring-inset"
                    end={
                        <Button
                            size="sm"
                            color="transparent"
                            className="mr-1 rounded text-gray-500 hover:text-gray-900"
                            aria-label={passwordVisible ? "Hide password" : "Show password"}
                            onClick={() => setPasswordVisible(!passwordVisible)}
                            icon={
                                <iconify-icon
                                    icon={passwordVisible ? "lucide:eye-off" : "lucide:eye"}
                                />
                            }
                        />
                    }
                >
                    <InputIcon>
                        <iconify-icon icon="lucide:lock" />
                    </InputIcon>
                    <input
                        type={passwordVisible ? "text" : "password"}
                        defaultValue="hunter2"
                        aria-label="Password"
                    />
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
                        className="w-48 rounded-md ring-1 ring-inset"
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
                <InputGroup color="gray" className="w-56 items-center rounded-full">
                    <InputIcon>
                        <iconify-icon icon="lucide:search" />
                    </InputIcon>
                    <input type="search" placeholder="rounded-full" aria-label="Pill search" />
                </InputGroup>
                <Input
                    className="w-48 border-b-2 focus:border-black"
                    placeholder="underline"
                    aria-label="Underline"
                />
            </DemoSection>
        </DemoPage>
    );
}
