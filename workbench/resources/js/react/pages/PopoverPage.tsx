import { useState } from "react";
import type { Placement } from "@floating-ui/react";
import {
    Button,
    ButtonContent,
    ButtonCopy,
    ButtonIcon,
    InputGroup,
    InputIcon,
    Popover,
    Textarea,
} from "@/react/index";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const placements: Placement[] = [
    "top-start",
    "top",
    "top-end",
    "left-start",
    "right-start",
    "left",
    "right",
    "left-end",
    "right-end",
    "bottom-start",
    "bottom",
    "bottom-end",
];

const offsets = [0, 4, 16];

const animations = ["default", false] as const;

const options = Array.from({ length: 12 }, (_, i) => `Option ${i + 1}`);

const menu = [
    { icon: "lucide:user", label: "Profile" },
    { icon: "lucide:settings", label: "Settings" },
    { icon: "lucide:credit-card", label: "Billing" },
];

export default function PopoverPage() {
    const [controlled, setControlled] = useState(false);

    const [feedback, setFeedback] = useState("");

    const [search, setSearch] = useState("");
    const [values, setValues] = useState(["Option 2"]);

    const query = search.toLowerCase();
    const filteredOptions = query
        ? options.filter((option) => option.toLowerCase().includes(query))
        : options;

    return (
        <DemoPage
            title="Popover"
            description="Floating content positioned with floating-ui and portaled to the body. Closes on outside click and Escape, traps focus by default, and becomes a bottom sheet with a backdrop below the md breakpoint."
            tags={["Popover"]}
        >
            <DemoSection
                title="Basic"
                description="Spread the trigger render prop on your button and call toggle, show or hide."
            >
                <Popover
                    trap={false}
                    className="max-w-64"
                    popover={() => (
                        <div className="rounded-lg border border-gray-200 bg-white p-3 text-sm shadow-lg">
                            Popovers close when you click outside or press Escape.
                        </div>
                    )}
                >
                    {({ trigger, toggle }) => (
                        <Button
                            {...trigger}
                            color="white"
                            className="rounded-md ring-1 ring-inset"
                            onClick={toggle}
                        >
                            <ButtonContent>Open popover</ButtonContent>
                        </Button>
                    )}
                </Popover>
            </DemoSection>

            <DemoSection
                title="Placement"
                description="Any floating-ui placement. It flips and shifts automatically when there is no room."
            >
                <div className="mx-auto grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {placements.map((placement) => (
                        <Popover
                            key={placement}
                            placement={placement}
                            trap={false}
                            backdrop={false}
                            popover={() => (
                                <div className="rounded-md bg-gray-900 px-2 py-1 font-mono text-xs text-white shadow-lg">
                                    {placement}
                                </div>
                            )}
                        >
                            {({ trigger, toggle }) => (
                                <Button
                                    {...trigger}
                                    color="white"
                                    size="sm"
                                    className="w-full justify-center rounded-md font-mono ring-1 ring-inset"
                                    onClick={toggle}
                                >
                                    <ButtonContent>{placement}</ButtonContent>
                                </Button>
                            )}
                        </Popover>
                    ))}
                </div>
            </DemoSection>

            <DemoSection
                title="Offset"
                description="Distance in pixels between trigger and content. Defaults to 4. Also accepts floating-ui offset options."
            >
                {offsets.map((offset) => (
                    <Popover
                        key={offset}
                        offset={offset}
                        trap={false}
                        backdrop={false}
                        popover={() => (
                            <div className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-lg">
                                {offset}px away
                            </div>
                        )}
                    >
                        {({ trigger, toggle }) => (
                            <Button
                                {...trigger}
                                color="white"
                                className="rounded-md ring-1 ring-inset"
                                onClick={toggle}
                            >
                                <ButtonContent>offset {offset}</ButtonContent>
                            </Button>
                        )}
                    </Popover>
                ))}
            </DemoSection>

            <DemoSection
                title="Dropdown menu"
                description='role="menu" sets aria-haspopup on the trigger. Items call hide from the popover render function.'
            >
                <Popover
                    placement="bottom-start"
                    role="menu"
                    className="w-56"
                    popover={({ hide }) => (
                        <div className="flex flex-col rounded-lg border border-gray-200 bg-white p-1 shadow-lg">
                            <p className="px-3 py-2 text-xs text-gray-500">jane@example.com</p>
                            {menu.map((item) => (
                                <Button
                                    key={item.label}
                                    size="sm"
                                    color="transparent"
                                    role="menuitem"
                                    className="w-full rounded-md hover:bg-gray-100"
                                    onClick={hide}
                                >
                                    <ButtonIcon>
                                        <iconify-icon icon={item.icon} />
                                    </ButtonIcon>
                                    <ButtonContent>{item.label}</ButtonContent>
                                </Button>
                            ))}
                            <hr className="my-1 border-gray-200" />
                            <Button
                                size="sm"
                                color="transparent"
                                role="menuitem"
                                className="w-full rounded-md text-rose-600 hover:bg-rose-50"
                                onClick={hide}
                            >
                                <ButtonIcon>
                                    <iconify-icon icon="lucide:log-out" />
                                </ButtonIcon>
                                <ButtonContent>Sign out</ButtonContent>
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
                        >
                            <ButtonIcon>
                                <span className="flex size-full items-center justify-center rounded-full bg-sky-500 text-[0.5rem] font-bold text-white">
                                    JC
                                </span>
                            </ButtonIcon>
                            <ButtonContent>Jane Cooper</ButtonContent>
                            <ButtonIcon>
                                <iconify-icon icon="lucide:chevron-down" />
                            </ButtonIcon>
                        </Button>
                    )}
                </Popover>
            </DemoSection>

            <DemoSection
                title="Focus trap"
                description="trap is on by default: Tab cycles inside the content and the first focusable element is focused on open. Pass trap={false} to opt out."
            >
                <Popover
                    placement="bottom-start"
                    className="w-72"
                    popover={({ hide }) => (
                        <form
                            className="flex flex-col gap-2 rounded-lg border border-gray-200 bg-white p-3 shadow-lg"
                            onSubmit={(event) => {
                                event.preventDefault();
                                hide();
                            }}
                        >
                            <label htmlFor="popover-feedback" className="font-bold">
                                Your feedback
                            </label>
                            <Textarea
                                id="popover-feedback"
                                value={feedback}
                                onChange={(event) => setFeedback(event.target.value)}
                                color="white"
                                rows={3}
                                className="w-full rounded-md ring-1 ring-inset"
                                placeholder="What can we improve?"
                            />
                            <div className="flex justify-end gap-2">
                                <Button
                                    size="sm"
                                    color="white"
                                    className="rounded-md ring-1 ring-inset"
                                    onClick={hide}
                                >
                                    <ButtonContent>Cancel</ButtonContent>
                                </Button>
                                <Button
                                    size="sm"
                                    type="submit"
                                    color="black"
                                    className="rounded-md"
                                >
                                    <ButtonContent>Send</ButtonContent>
                                </Button>
                            </div>
                        </form>
                    )}
                >
                    {({ trigger, toggle }) => (
                        <Button {...trigger} color="black" className="rounded-md" onClick={toggle}>
                            <ButtonIcon>
                                <iconify-icon icon="lucide:message-square" />
                            </ButtonIcon>
                            <ButtonContent>Send feedback</ButtonContent>
                        </Button>
                    )}
                </Popover>
            </DemoSection>

            <DemoSection
                title="Controlled"
                description="open and onOpenChange control the open state, so anything can open or close the popover."
            >
                <Popover
                    open={controlled}
                    onOpenChange={setControlled}
                    trap={false}
                    placement="right"
                    popover={() => (
                        <div className="rounded-md bg-gray-900 px-3 py-2 text-sm text-white shadow-lg">
                            Opened from outside.
                        </div>
                    )}
                >
                    {({ trigger }) => (
                        <span
                            {...trigger}
                            className="flex size-10 items-center justify-center rounded-full bg-gray-100"
                        >
                            <iconify-icon icon="lucide:lightbulb" className="text-xl" />
                        </span>
                    )}
                </Popover>

                <Button
                    color="white"
                    className="rounded-md ring-1 ring-inset"
                    onClick={() => setControlled(true)}
                >
                    <ButtonContent>Open it from here</ButtonContent>
                </Button>
                <span className="font-mono text-xs text-gray-500">open: {String(controlled)}</span>
            </DemoSection>

            <DemoSection
                title="Combobox"
                description="A searchable multi-select built from popover, input group and checkbox buttons."
            >
                <Popover
                    placement="bottom-start"
                    className="md:w-72"
                    popover={() => (
                        <div className="flex w-full flex-col rounded-lg border border-gray-200 bg-white shadow-lg">
                            <div className="border-b border-gray-200 p-1">
                                <InputGroup color="transparent" size="sm">
                                    <InputIcon>
                                        <iconify-icon icon="lucide:search" />
                                    </InputIcon>
                                    <input
                                        value={search}
                                        onChange={(event) => setSearch(event.target.value)}
                                        type="text"
                                        placeholder="Search"
                                        aria-label="Search options"
                                    />
                                </InputGroup>
                            </div>

                            <div className="flex max-h-56 flex-col gap-0.5 overflow-auto p-1">
                                {filteredOptions.map((option) => (
                                    <Button
                                        key={option}
                                        tag="label"
                                        className="w-full rounded-md"
                                        color="transparent"
                                        colorChecked="gray"
                                        variantChecked="light"
                                        size="sm"
                                    >
                                        <input
                                            type="checkbox"
                                            value={option}
                                            checked={values.includes(option)}
                                            onChange={(event) => {
                                                const checked = event.target.checked;
                                                setValues((previous) =>
                                                    checked
                                                        ? [...previous, option]
                                                        : previous.filter(
                                                              (value) => value !== option,
                                                          ),
                                                );
                                            }}
                                        />
                                        <ButtonContent>{option}</ButtonContent>
                                        <ButtonIcon>
                                            <iconify-icon
                                                icon="lucide:check"
                                                className={
                                                    values.includes(option)
                                                        ? "visible"
                                                        : "invisible"
                                                }
                                            />
                                        </ButtonIcon>
                                    </Button>
                                ))}
                                {!filteredOptions.length && (
                                    <p className="px-3 py-2 text-sm text-gray-500">No results</p>
                                )}
                            </div>
                        </div>
                    )}
                >
                    {({ trigger, toggle }) => (
                        <Button
                            {...trigger}
                            className="w-56 justify-between rounded-md ring-1 ring-inset"
                            color="white"
                            onClick={toggle}
                        >
                            <ButtonContent className="truncate">
                                {values.length ? values.join(", ") : "Select options"}
                            </ButtonContent>
                            <ButtonIcon>
                                <iconify-icon icon="lucide:chevrons-up-down" />
                            </ButtonIcon>
                        </Button>
                    )}
                </Popover>
            </DemoSection>

            <DemoSection
                title="Animation"
                description='animation="default" scales in from the anchor side; animation={false} disables it.'
            >
                {animations.map((animation) => (
                    <Popover
                        key={String(animation)}
                        animation={animation}
                        trap={false}
                        backdrop={false}
                        popover={() => (
                            <div className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-lg">
                                Animation: {String(animation)}
                            </div>
                        )}
                    >
                        {({ trigger, toggle }) => (
                            <Button
                                {...trigger}
                                color="white"
                                className="rounded-md ring-1 ring-inset"
                                onClick={toggle}
                            >
                                <ButtonContent>
                                    {animation === false
                                        ? "animation={false}"
                                        : `animation="${animation}"`}
                                </ButtonContent>
                            </Button>
                        )}
                    </Popover>
                ))}
            </DemoSection>

            <DemoSection
                title="Mobile bottom sheet"
                description="Below the md breakpoint, content docks to the bottom of the screen and the backdrop dims the page. Pass backdrop={false} to remove it. Resize the window to try it."
            >
                <Popover
                    trap={false}
                    className="md:w-72"
                    popover={() => (
                        <div className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
                            <p className="font-semibold">Share this page</p>
                            <InputGroup color="gray" size="sm" className="rounded-md">
                                <input
                                    type="text"
                                    value="https://example.com/p/42"
                                    readOnly
                                    aria-label="Link"
                                />
                                <ButtonCopy
                                    copy="https://example.com/p/42"
                                    size="xs"
                                    color="white"
                                    className="rounded ring-1 ring-inset"
                                    tooltip={(copied) => (copied ? "Copied!" : "Copy")}
                                >
                                    {({ copied }) => (
                                        <>
                                            <ButtonIcon>
                                                <iconify-icon
                                                    icon={
                                                        copied ? "lucide:check" : "lucide:clipboard"
                                                    }
                                                />
                                            </ButtonIcon>
                                            <ButtonContent>Copy</ButtonContent>
                                        </>
                                    )}
                                </ButtonCopy>
                            </InputGroup>
                        </div>
                    )}
                >
                    {({ trigger, toggle }) => (
                        <Button
                            {...trigger}
                            color="white"
                            className="rounded-md ring-1 ring-inset"
                            onClick={toggle}
                        >
                            <ButtonContent>Share</ButtonContent>
                            <ButtonIcon>
                                <iconify-icon icon="lucide:share-2" />
                            </ButtonIcon>
                        </Button>
                    )}
                </Popover>
            </DemoSection>
        </DemoPage>
    );
}
