import { useState } from "react";
import {
    Button,
    Checkbox,
    Field,
    FieldError,
    FieldHelp,
    FieldInline,
    FieldLabel,
    Input,
    InputGroup,
    InputIcon,
    Select,
    Switch,
    Textarea,
} from "@/react/index";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

export default function FieldPage() {
    const [email, setEmail] = useState("jane@");
    const emailError = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)
        ? null
        : "Please enter a valid email address.";

    const [message, setMessage] = useState("");

    return (
        <DemoPage
            title="Field"
            description="Layout helpers for form controls: a label, the control, help text and an error message, stacked or inline."
            tags={["Field", "FieldInline", "FieldLabel", "FieldHelp", "FieldError"]}
        >
            <DemoSection title="Label" description="htmlFor links the label to the control.">
                <Field label="Full name" htmlFor="field-name" className="w-full max-w-sm">
                    <Input
                        id="field-name"
                        className="rounded-md ring-1 ring-inset"
                        placeholder="Jane Doe"
                    />
                </Field>
            </DemoSection>

            <DemoSection title="Help text">
                <Field
                    label="Username"
                    htmlFor="field-username"
                    help="Letters, numbers and underscores only."
                    className="w-full max-w-sm"
                >
                    <InputGroup
                        className="items-center rounded-md ring-1 ring-inset"
                        start={<span className="pl-3 text-gray-500">@</span>}
                    >
                        <input
                            id="field-username"
                            type="text"
                            className="pl-1"
                            placeholder="jane_doe"
                        />
                    </InputGroup>
                </Field>
            </DemoSection>

            <DemoSection
                title="Error"
                description="error takes a message, or an array of messages and shows the first. Nothing renders without one."
            >
                <div className="grid w-full items-start gap-6 sm:grid-cols-2">
                    <Field
                        label="Email"
                        htmlFor="field-email"
                        error="This email address is already taken."
                    >
                        <Input
                            id="field-email"
                            type="email"
                            aria-invalid="true"
                            className="rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500"
                            defaultValue="jane@example.com"
                        />
                    </Field>

                    <Field
                        label="Password"
                        htmlFor="field-password"
                        help="At least 8 characters."
                        error={["The password must contain at least one number.", "Too common."]}
                    >
                        <Input
                            id="field-password"
                            type="password"
                            aria-invalid="true"
                            className="rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500"
                            defaultValue="password"
                        />
                    </Field>
                </div>
            </DemoSection>

            <DemoSection
                title="Live validation"
                description="Derive error from state: the message appears and disappears as you type."
            >
                <Field
                    label="Email"
                    htmlFor="field-live-email"
                    error={emailError}
                    className="w-full max-w-sm"
                >
                    <InputGroup
                        className={`items-center rounded-md ring-1 ring-inset ${
                            emailError ? "ring-rose-500" : "ring-emerald-500"
                        }`}
                    >
                        <InputIcon>
                            <iconify-icon
                                icon={emailError ? "lucide:mail" : "lucide:circle-check"}
                            />
                        </InputIcon>
                        <input
                            id="field-live-email"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            aria-invalid={!!emailError}
                        />
                    </InputGroup>
                </Field>
            </DemoSection>

            <DemoSection
                title="Rich content"
                description="label and help take any content, and renderError replaces the error message, such as links (underlined automatically)."
            >
                <Field
                    htmlFor="field-rich-content"
                    className="w-full max-w-sm"
                    label={
                        <>
                            Website <span className="font-normal text-gray-500">(optional)</span>
                        </>
                    }
                    help={
                        <>
                            Shown on your <a href="#rich-content">public profile</a>.
                        </>
                    }
                    renderError={
                        <>
                            This URL looks wrong. <a href="#rich-content">See accepted formats</a>.
                        </>
                    }
                >
                    <Input
                        id="field-rich-content"
                        className="rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500"
                        defaultValue="htp://example"
                    />
                </Field>
            </DemoSection>

            <DemoSection
                title="Tooltip"
                description="tooltip adds a hover tooltip on the whole field."
            >
                <Field
                    label="API key"
                    htmlFor="field-api-key"
                    tooltip="Generated in your account settings"
                    className="w-full max-w-sm"
                >
                    <Input
                        id="field-api-key"
                        color="gray"
                        readOnly
                        className="rounded-md font-mono ring-1 ring-inset"
                        defaultValue="sk_live_••••••••4242"
                    />
                </Field>
            </DemoSection>

            <DemoSection
                title="Inline"
                description="FieldInline puts label, help and error on the left and the control on the right."
            >
                <div className="flex w-full max-w-lg flex-col gap-4">
                    <FieldInline
                        label="Public profile"
                        help="Anyone can see your name and avatar."
                        htmlFor="field-public"
                    >
                        <Switch id="field-public" defaultChecked />
                    </FieldInline>

                    <FieldInline
                        label="Language"
                        help="Used for emails and the interface."
                        htmlFor="field-language"
                    >
                        <Select
                            id="field-language"
                            defaultValue="English"
                            size="sm"
                            className="rounded-md ring-1 ring-inset"
                        >
                            <option>English</option>
                            <option>Français</option>
                        </Select>
                    </FieldInline>
                </div>
            </DemoSection>

            <DemoSection
                title="Building blocks"
                description="Use FieldLabel, FieldHelp and FieldError on their own for custom layouts."
            >
                <div className="flex flex-col gap-2">
                    <FieldLabel htmlFor="field-blocks">FieldLabel</FieldLabel>
                    <FieldHelp>
                        FieldHelp, with a <a href="#building-blocks">link</a>.
                    </FieldHelp>
                    <FieldError error="FieldError, with a message." />
                </div>
            </DemoSection>

            <DemoSection title="Form" description="Everything together.">
                <form
                    className="grid w-full max-w-xl gap-5 sm:grid-cols-2"
                    onSubmit={(event) => event.preventDefault()}
                >
                    <Field label="First name" htmlFor="form-first-name">
                        <Input
                            id="form-first-name"
                            className="rounded-md ring-1 ring-inset"
                            defaultValue="Jane"
                        />
                    </Field>

                    <Field label="Last name" htmlFor="form-last-name">
                        <Input
                            id="form-last-name"
                            className="rounded-md ring-1 ring-inset"
                            defaultValue="Doe"
                        />
                    </Field>

                    <Field
                        label="Email"
                        htmlFor="form-email"
                        error="Please enter a valid email address."
                        className="sm:col-span-2"
                    >
                        <InputGroup className="items-center rounded-md ring-1 ring-inset ring-rose-500">
                            <InputIcon>
                                <iconify-icon icon="lucide:mail" />
                            </InputIcon>
                            <input
                                id="form-email"
                                type="email"
                                defaultValue="jane@"
                                aria-invalid="true"
                            />
                        </InputGroup>
                    </Field>

                    <Field label="Country" htmlFor="form-country">
                        <Select
                            id="form-country"
                            defaultValue="France"
                            className="rounded-md ring-1 ring-inset"
                        >
                            <option>France</option>
                            <option>Belgium</option>
                            <option>Switzerland</option>
                        </Select>
                    </Field>

                    <Field label="Postal code" htmlFor="form-postal-code">
                        <Input
                            id="form-postal-code"
                            className="rounded-md ring-1 ring-inset"
                            defaultValue="75001"
                        />
                    </Field>

                    <Field
                        label="Message"
                        htmlFor="form-message"
                        help="Optional."
                        className="sm:col-span-2"
                    >
                        <Textarea
                            id="form-message"
                            value={message}
                            onChange={(event) => setMessage(event.target.value)}
                            color="white"
                            autosized
                            className="min-h-20 rounded-md ring-1 ring-inset"
                        />
                    </Field>

                    <label className="flex gap-2 text-sm sm:col-span-2">
                        <Checkbox name="form-terms" defaultChecked />
                        I agree to the terms and privacy policy.
                    </label>

                    <div className="flex justify-end gap-2 sm:col-span-2">
                        <Button color="white" className="rounded-md ring-1 ring-inset">
                            Cancel
                        </Button>
                        <Button type="submit" color="black" className="rounded-md">
                            Save
                        </Button>
                    </div>
                </form>
            </DemoSection>
        </DemoPage>
    );
}
