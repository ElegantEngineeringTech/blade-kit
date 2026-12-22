import clsx from "clsx";
import {
    Accordion,
    AccordionButton,
    Alert,
    Badge,
    Button,
    ButtonCopy,
    Checkbox,
    Field,
    Input,
    InputCard,
    InputGroup,
    InputIcon,
    Popover,
    Radio,
    Range,
    RangeContainer,
    RangeProgress,
    RangeTicks,
    RangeTooltip,
    RangeTooltipContainer,
    Select,
    Switch,
    Tag,
    Textarea,
    Tooltip,
} from "@/react/index";
import DemoCell from "../demo/DemoCell";
import { components, url } from "../registry";

const faq = [
    {
        question: "What is Blade Kit?",
        answer: "Blade and Vue components built on Tailwind CSS.",
    },
    {
        question: "Does it need Alpine?",
        answer: "Only the Blade flavor, for interactive components.",
    },
];

const plans = [
    { name: "Hobby", price: "Free forever" },
    { name: "Pro", price: "€12 / month" },
];

const menu = [
    { icon: "lucide:square-pen", label: "Edit" },
    { icon: "lucide:copy", label: "Duplicate" },
];

const toolbar = [
    { icon: "lucide:bold", label: "Bold" },
    { icon: "lucide:italic", label: "Italic" },
    { icon: "lucide:underline", label: "Underline" },
];

const frequencies = ["Daily", "Weekly", "Monthly"];

export default function IndexPage() {
    return (
        <>
            <header className="flex items-center justify-between gap-3 border-b border-gray-200 px-4 py-3">
                <div className="flex items-baseline gap-2">
                    <h1 className="font-bold">Blade Kit</h1>
                    <span className="text-sm text-gray-500">
                        {components.length} React components
                    </span>
                </div>

                <div className="flex rounded-lg bg-gray-200/70 p-1 text-sm *:rounded-md">
                    <Button
                        tag="a"
                        href="/"
                        size="sm"
                        color="transparent"
                        className="text-gray-600 hover:text-gray-900"
                    >
                        Blade
                    </Button>
                    <Button
                        tag="a"
                        href="/vue"
                        size="sm"
                        color="transparent"
                        className="text-gray-600 hover:text-gray-900"
                    >
                        Vue
                    </Button>
                    <Button
                        tag="a"
                        href={url()}
                        size="sm"
                        color="white"
                        className="shadow-sm ring-1 ring-inset"
                    >
                        React
                    </Button>
                </div>
            </header>

            <div className="overflow-hidden">
                <div className="-mr-px grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
                    <DemoCell title="Button" href={url("button")}>
                        <div className="flex flex-wrap items-center justify-center gap-2">
                            <Button
                                color="black"
                                className="rounded-md"
                                icon={<iconify-icon icon="lucide:plus" />}
                            >
                                New project
                            </Button>
                            <Button color="white" className="rounded-md ring-1 ring-inset">
                                Cancel
                            </Button>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-2">
                            <Button
                                color="rose"
                                variant="light"
                                size="sm"
                                className="rounded-md"
                                icon={<iconify-icon icon="lucide:trash-2" />}
                            >
                                Delete
                            </Button>
                            <Button
                                color="white"
                                size="sm"
                                className="rounded-md ring-1 ring-inset"
                                loading
                            >
                                Saving
                            </Button>
                            <ButtonCopy
                                copy="npm install"
                                color="white"
                                size="sm"
                                className="rounded-full ring-1 ring-inset"
                                aria-label="Copy"
                                icon={(copied) => (
                                    <iconify-icon
                                        icon={copied ? "lucide:check" : "lucide:clipboard"}
                                    />
                                )}
                                tooltip={(copied) => (copied ? "Copied!" : "Copy")}
                            />
                        </div>
                    </DemoCell>

                    <DemoCell title="Popover" href={url("popover")}>
                        <Popover
                            placement="bottom-start"
                            role="menu"
                            className="w-48"
                            popover={({ hide }) => (
                                <div className="flex flex-col gap-0.5 rounded-lg border border-gray-200 bg-white p-1 shadow-lg">
                                    {menu.map((item) => (
                                        <Button
                                            key={item.label}
                                            size="sm"
                                            color="transparent"
                                            role="menuitem"
                                            className="w-full rounded-md hover:bg-gray-100"
                                            onClick={hide}
                                            icon={<iconify-icon icon={item.icon} />}
                                        >
                                            {item.label}
                                        </Button>
                                    ))}
                                    <Button
                                        size="sm"
                                        color="transparent"
                                        role="menuitem"
                                        className="w-full rounded-md text-rose-600 hover:bg-rose-50"
                                        onClick={hide}
                                        icon={<iconify-icon icon="lucide:trash-2" />}
                                    >
                                        Delete
                                    </Button>
                                </div>
                            )}
                        >
                            {({ trigger, toggle }) => (
                                <Button
                                    {...trigger}
                                    color="white"
                                    className="rounded-md ring-1 ring-inset"
                                    onClick={toggle}
                                    iconRight={<iconify-icon icon="lucide:chevron-down" />}
                                >
                                    Options
                                </Button>
                            )}
                        </Popover>
                    </DemoCell>

                    <DemoCell title="Tooltip" href={url("tooltip")}>
                        <div className="flex gap-1 rounded-lg bg-white p-1 shadow-sm ring-1 ring-gray-200">
                            {toolbar.map((item) => (
                                <Tooltip key={item.label} tooltip={item.label}>
                                    {({ trigger }) => (
                                        <Button
                                            {...trigger}
                                            color="transparent"
                                            size="sm"
                                            className="rounded-md hover:bg-gray-100"
                                            aria-label={item.label}
                                            icon={<iconify-icon icon={item.icon} />}
                                        />
                                    )}
                                </Tooltip>
                            ))}
                        </div>
                    </DemoCell>

                    <DemoCell title="Accordion" href={url("accordion")}>
                        <div className="w-full max-w-64 divide-y divide-gray-200 rounded-lg bg-white ring-1 ring-gray-200">
                            {faq.map((item, i) => (
                                <Accordion
                                    key={item.question}
                                    defaultExpanded={i === 0}
                                    button={
                                        <AccordionButton
                                            color="transparent"
                                            className="w-full font-semibold"
                                            iconRight={({ expanded }) => (
                                                <iconify-icon
                                                    icon="lucide:chevron-down"
                                                    className={clsx(
                                                        "transition-transform",
                                                        expanded && "rotate-180",
                                                    )}
                                                />
                                            )}
                                        >
                                            {item.question}
                                        </AccordionButton>
                                    }
                                >
                                    <p className="px-3 pb-3 text-sm text-gray-600">{item.answer}</p>
                                </Accordion>
                            ))}
                        </div>
                    </DemoCell>

                    <DemoCell title="Input" href={url("input")}>
                        <InputGroup
                            className="w-full max-w-64 items-center rounded-md ring-1 ring-inset"
                            end={
                                <Tag color="gray" className="mr-2 rounded font-mono">
                                    ⌘K
                                </Tag>
                            }
                        >
                            <InputIcon>
                                <iconify-icon icon="lucide:search" />
                            </InputIcon>
                            <input type="search" placeholder="Search" aria-label="Search" />
                        </InputGroup>

                        <Input
                            color="white"
                            className="w-full max-w-64 rounded-md ring-1 ring-inset"
                            placeholder="you@example.com"
                            aria-label="Email"
                        />
                    </DemoCell>

                    <DemoCell title="Textarea" href={url("textarea")}>
                        <Textarea
                            color="white"
                            autosized
                            placeholder="Write a comment…"
                            className="w-full max-w-64 rounded-md ring-1 ring-inset"
                            aria-label="Comment"
                        />
                    </DemoCell>

                    <DemoCell title="Select" href={url("select")}>
                        <Select
                            defaultValue="France"
                            className="w-full max-w-48 rounded-md ring-1 ring-inset"
                            aria-label="Country"
                        >
                            <option>France</option>
                            <option>Germany</option>
                            <option>Italy</option>
                            <option>Spain</option>
                        </Select>
                    </DemoCell>

                    <DemoCell title="Checkbox" href={url("checkbox")}>
                        <div className="flex flex-col gap-2">
                            <label className="flex gap-2">
                                <Checkbox defaultChecked />
                                Email notifications
                            </label>
                            <label className="flex gap-2">
                                <Checkbox />
                                Push notifications
                            </label>
                            <label className="flex gap-2 text-gray-400">
                                <Checkbox disabled />
                                SMS (unavailable)
                            </label>
                        </div>
                    </DemoCell>

                    <DemoCell title="Radio" href={url("radio")}>
                        <div className="flex flex-col gap-2">
                            {frequencies.map((frequency, i) => (
                                <label key={frequency} className="flex gap-2">
                                    <Radio
                                        name="index-frequency"
                                        value={frequency}
                                        defaultChecked={i === 1}
                                    />
                                    {frequency}
                                </label>
                            ))}
                        </div>
                    </DemoCell>

                    <DemoCell title="Switch" href={url("switch")}>
                        <div className="flex flex-col gap-3">
                            <label className="flex items-center gap-3">
                                <Switch defaultChecked />
                                Wi-Fi
                            </label>
                            <label className="flex items-center gap-3">
                                <Switch color="sky" />
                                Bluetooth
                            </label>
                            <label className="flex items-center gap-3 text-gray-400">
                                <Switch defaultChecked disabled />
                                Airplane mode
                            </label>
                        </div>
                    </DemoCell>

                    <DemoCell title="Range" href={url("range")}>
                        <RangeContainer className="w-52 rounded-full">
                            <Range
                                step={10}
                                defaultValue={40}
                                className="mb-1 w-full"
                                aria-label="Volume"
                            />
                            <RangeTicks className="px-2.5" />
                            <RangeTooltipContainer>
                                <RangeTooltip className="rounded" />
                            </RangeTooltipContainer>
                            <RangeProgress />
                        </RangeContainer>
                    </DemoCell>

                    <DemoCell title="Input card" href={url("input-card")}>
                        <div className="flex w-full max-w-64 flex-col gap-2">
                            {plans.map((plan, i) => (
                                <InputCard key={plan.name} className="rounded-lg ring-1 ring-inset">
                                    <Radio
                                        name="index-plan"
                                        value={plan.name}
                                        defaultChecked={i === 1}
                                    />
                                    <div className="-mt-0.5">
                                        <p className="font-semibold">{plan.name}</p>
                                        <p className="text-sm text-gray-500">{plan.price}</p>
                                    </div>
                                </InputCard>
                            ))}
                        </div>
                    </DemoCell>

                    <DemoCell title="Field" href={url("field")}>
                        <Field
                            label="Username"
                            htmlFor="index-username"
                            help="Visible on your public profile."
                            className="w-full max-w-64"
                        >
                            <Input
                                id="index-username"
                                className="rounded-md ring-1 ring-inset"
                                placeholder="jane_doe"
                            />
                        </Field>
                    </DemoCell>

                    <DemoCell title="Alert" href={url("alert")}>
                        <Alert
                            color="emerald"
                            size="base"
                            className="w-full rounded-md"
                            icon={<iconify-icon icon="lucide:circle-check" />}
                        >
                            Your changes have been saved.
                        </Alert>

                        <Alert
                            color="rose"
                            size="base"
                            className="w-full rounded-md"
                            icon={<iconify-icon icon="lucide:triangle-alert" />}
                        >
                            Payment failed. Please update your card.
                        </Alert>
                    </DemoCell>

                    <DemoCell title="Badge" href={url("badge")}>
                        <div className="flex items-center gap-4">
                            <Button
                                color="white"
                                className="rounded-full ring-1 ring-inset"
                                badge={1}
                                aria-label="Notifications (unread)"
                                icon={<iconify-icon icon="lucide:bell" />}
                            />

                            <Badge count={3} label="3 unread messages" />
                            <Badge count={42} color="sky" label="42 new" />
                            <Badge count={128} color="black" label="128 notifications" />
                        </div>
                    </DemoCell>

                    <DemoCell title="Tag" href={url("tag")}>
                        <div className="flex max-w-64 flex-wrap justify-center gap-2">
                            <Tag color="emerald" variant="light" className="rounded-full">
                                Active
                            </Tag>
                            <Tag color="amber" variant="light" className="rounded-full">
                                Pending
                            </Tag>
                            <Tag color="rose" variant="light" className="rounded-full">
                                Failed
                            </Tag>
                            <Tag
                                color="white"
                                className="rounded-full ring-1 ring-inset"
                                icon={<iconify-icon icon="lucide:hash" />}
                                button={
                                    <Button
                                        color="transparent"
                                        size="2xs"
                                        className="rounded-full hover:bg-gray-100"
                                        aria-label="Remove design"
                                        icon={<iconify-icon icon="lucide:x" />}
                                    />
                                }
                            >
                                design
                            </Tag>
                        </div>
                    </DemoCell>
                </div>
            </div>
        </>
    );
}
