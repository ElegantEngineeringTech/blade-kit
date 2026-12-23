import { useState } from "react";
import {
    Button,
    ButtonContent,
    Checkbox,
    Field,
    FieldContent,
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
    Tooltip,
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
            description="Lays out a form control with its label, help text and error message, stacked or inline. Compose the parts you need, in the order you want."
            tags={["Field", "FieldInline", "FieldContent", "FieldLabel", "FieldHelp", "FieldError"]}
        >
            <DemoSection title="Label" description="htmlFor links the label to the control.">
                <Field className="w-full max-w-sm">
                    <FieldLabel htmlFor="field-name">Full name</FieldLabel>
                    <Input
                        id="field-name"
                        className="rounded-md ring-1 ring-inset"
                        placeholder="Jane Doe"
                    />
                </Field>
            </DemoSection>

            <DemoSection title="Help text">
                <Field className="w-full max-w-sm">
                    <FieldLabel htmlFor="field-username">Username</FieldLabel>
                    <InputGroup className="rounded-md ring-1 ring-inset">
                        <span className="pl-3 text-gray-500">@</span>
                        <input
                            id="field-username"
                            type="text"
                            className="pl-1"
                            placeholder="jane_doe"
                        />
                    </InputGroup>
                    <FieldHelp>Letters, numbers and underscores only.</FieldHelp>
                </Field>
            </DemoSection>

            <DemoSection
                title="Error"
                description="error takes a message, or an array of messages and shows the first. Nothing renders without one."
            >
                <div className="grid w-full items-start gap-6 sm:grid-cols-2">
                    <Field>
                        <FieldLabel htmlFor="field-email">Email</FieldLabel>
                        <Input
                            id="field-email"
                            type="email"
                            aria-invalid="true"
                            className="rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500"
                            defaultValue="jane@example.com"
                        />
                        <FieldError error="This email address is already taken." />
                    </Field>

                    <Field>
                        <FieldLabel htmlFor="field-password">Password</FieldLabel>
                        <Input
                            id="field-password"
                            type="password"
                            aria-invalid="true"
                            className="rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500"
                            defaultValue="password"
                        />
                        <FieldHelp>At least 8 characters.</FieldHelp>
                        <FieldError
                            error={[
                                "The password must contain at least one number.",
                                "Too common.",
                            ]}
                        />
                    </Field>
                </div>
            </DemoSection>

            <DemoSection
                title="Live validation"
                description="Derive error from state: the message appears and disappears as you type."
            >
                <Field className="w-full max-w-sm">
                    <FieldLabel htmlFor="field-live-email">Email</FieldLabel>
                    <InputGroup
                        className={`rounded-md ring-1 ring-inset ${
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
                    <FieldError error={emailError} />
                </Field>
            </DemoSection>

            <DemoSection
                title="Rich content"
                description="Every part takes any content, such as links (underlined automatically)."
            >
                <Field className="w-full max-w-sm">
                    <FieldLabel htmlFor="field-rich-content">
                        Website <span className="font-normal text-gray-500">(optional)</span>
                    </FieldLabel>
                    <Input
                        id="field-rich-content"
                        className="rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500"
                        defaultValue="htp://example"
                    />
                    <FieldHelp>
                        Shown on your <a href="#rich-content">public profile</a>.
                    </FieldHelp>
                    <FieldError>
                        This URL looks wrong. <a href="#rich-content">See accepted formats</a>.
                    </FieldError>
                </Field>
            </DemoSection>

            <DemoSection
                title="Tooltip"
                description="Wrap the field in a Tooltip to get a tooltip on the whole field."
            >
                <Tooltip tooltip="Generated in your account settings">
                    {({ trigger }) => (
                        <Field {...trigger} className="w-full max-w-sm">
                            <FieldLabel htmlFor="field-api-key">API key</FieldLabel>
                            <Input
                                id="field-api-key"
                                color="gray"
                                readOnly
                                className="rounded-md font-mono"
                                defaultValue="sk_live_••••••••4242"
                            />
                        </Field>
                    )}
                </Tooltip>
            </DemoSection>

            <DemoSection
                title="Inline"
                description="FieldContent groups the label, help and error beside the control. Write the control first to put it on the left."
            >
                <div className="flex w-full max-w-lg flex-col gap-4">
                    <FieldInline>
                        <FieldContent>
                            <FieldLabel htmlFor="field-public">Public profile</FieldLabel>
                            <FieldHelp>Anyone can see your name and avatar.</FieldHelp>
                        </FieldContent>
                        <Switch id="field-public" defaultChecked />
                    </FieldInline>

                    <FieldInline>
                        <FieldContent>
                            <FieldLabel htmlFor="field-language">Language</FieldLabel>
                            <FieldHelp>Used for emails and the interface.</FieldHelp>
                        </FieldContent>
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
                description="Every part also works on its own, for custom layouts."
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
                    <Field>
                        <FieldLabel htmlFor="form-first-name">First name</FieldLabel>
                        <Input
                            id="form-first-name"
                            className="rounded-md ring-1 ring-inset"
                            defaultValue="Jane"
                        />
                    </Field>

                    <Field>
                        <FieldLabel htmlFor="form-last-name">Last name</FieldLabel>
                        <Input
                            id="form-last-name"
                            className="rounded-md ring-1 ring-inset"
                            defaultValue="Doe"
                        />
                    </Field>

                    <Field className="sm:col-span-2">
                        <FieldLabel htmlFor="form-email">Email</FieldLabel>
                        <InputGroup className="rounded-md ring-1 ring-inset ring-rose-500">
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
                        <FieldError error="Please enter a valid email address." />
                    </Field>

                    <Field>
                        <FieldLabel htmlFor="form-country">Country</FieldLabel>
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

                    <Field>
                        <FieldLabel htmlFor="form-postal-code">Postal code</FieldLabel>
                        <Input
                            id="form-postal-code"
                            className="rounded-md ring-1 ring-inset"
                            defaultValue="75001"
                        />
                    </Field>

                    <Field className="sm:col-span-2">
                        <FieldLabel htmlFor="form-message">Message</FieldLabel>
                        <Textarea
                            id="form-message"
                            value={message}
                            onChange={(event) => setMessage(event.target.value)}
                            color="white"
                            autosized
                            className="min-h-20 rounded-md ring-1 ring-inset"
                        />
                        <FieldHelp>Optional.</FieldHelp>
                    </Field>

                    <label className="flex gap-2 text-sm sm:col-span-2">
                        <Checkbox name="form-terms" defaultChecked />
                        I agree to the terms and privacy policy.
                    </label>

                    <div className="flex justify-end gap-2 sm:col-span-2">
                        <Button color="white" className="rounded-md ring-1 ring-inset">
                            <ButtonContent>Cancel</ButtonContent>
                        </Button>
                        <Button type="submit" color="black" className="rounded-md">
                            <ButtonContent>Save</ButtonContent>
                        </Button>
                    </div>
                </form>
            </DemoSection>
        </DemoPage>
    );
}
