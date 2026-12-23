<script setup lang="ts">
import { computed, ref } from "vue";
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
} from "@/vue/index";
import DemoPage from "../demo/DemoPage.vue";
import DemoSection from "../demo/DemoSection.vue";

const email = ref("jane@");
const emailError = computed(() =>
    /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value) ? null : "Please enter a valid email address.",
);

const message = ref("");
</script>

<template>
    <DemoPage
        title="Field"
        description="Lays out a form control with its label, help text and error message, stacked or inline. Compose the parts you need, in the order you want."
        :tags="['Field', 'FieldInline', 'FieldContent', 'FieldLabel', 'FieldHelp', 'FieldError']"
    >
        <DemoSection title="Label" description="for links the label to the control.">
            <Field class="w-full max-w-sm">
                <FieldLabel for="field-name">Full name</FieldLabel>
                <Input
                    id="field-name"
                    class="rounded-md ring-1 ring-inset"
                    placeholder="Jane Doe"
                />
            </Field>
        </DemoSection>

        <DemoSection title="Help text">
            <Field class="w-full max-w-sm">
                <FieldLabel for="field-username">Username</FieldLabel>
                <InputGroup class="rounded-md ring-1 ring-inset">
                    <span class="pl-3 text-gray-500">@</span>
                    <input id="field-username" type="text" class="pl-1" placeholder="jane_doe" />
                </InputGroup>
                <FieldHelp>Letters, numbers and underscores only.</FieldHelp>
            </Field>
        </DemoSection>

        <DemoSection
            title="Error"
            description="error takes a message, or an array of messages and shows the first. Nothing renders without one."
        >
            <div class="grid w-full items-start gap-6 sm:grid-cols-2">
                <Field>
                    <FieldLabel for="field-email">Email</FieldLabel>
                    <Input
                        id="field-email"
                        type="email"
                        aria-invalid="true"
                        class="rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500"
                        default-value="jane@example.com"
                    />
                    <FieldError error="This email address is already taken." />
                </Field>

                <Field>
                    <FieldLabel for="field-password">Password</FieldLabel>
                    <Input
                        id="field-password"
                        type="password"
                        aria-invalid="true"
                        class="rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500"
                        default-value="password"
                    />
                    <FieldHelp>At least 8 characters.</FieldHelp>
                    <FieldError
                        :error="['The password must contain at least one number.', 'Too common.']"
                    />
                </Field>
            </div>
        </DemoSection>

        <DemoSection
            title="Live validation"
            description="Bind error to a computed: the message appears and disappears as you type."
        >
            <Field class="w-full max-w-sm">
                <FieldLabel for="field-live-email">Email</FieldLabel>
                <InputGroup
                    class="rounded-md ring-1 ring-inset"
                    :class="emailError ? 'ring-rose-500' : 'ring-emerald-500'"
                >
                    <InputIcon>
                        <iconify-icon
                            :icon="emailError ? 'lucide:mail' : 'lucide:circle-check'"
                        ></iconify-icon>
                    </InputIcon>
                    <input
                        id="field-live-email"
                        v-model="email"
                        type="email"
                        :aria-invalid="!!emailError"
                    />
                </InputGroup>
                <FieldError :error="emailError" />
            </Field>
        </DemoSection>

        <DemoSection
            title="Rich content"
            description="Every part takes any content, such as links (underlined automatically)."
        >
            <Field class="w-full max-w-sm">
                <FieldLabel for="field-rich-content">
                    Website <span class="font-normal text-gray-500">(optional)</span>
                </FieldLabel>
                <Input
                    id="field-rich-content"
                    class="rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500"
                    default-value="htp://example"
                />
                <FieldHelp>Shown on your <a href="#rich-content">public profile</a>.</FieldHelp>
                <FieldError>
                    This URL looks wrong. <a href="#rich-content">See accepted formats</a>.
                </FieldError>
            </Field>
        </DemoSection>

        <DemoSection
            title="Tooltip"
            description="Wrap the field in a Tooltip to get a tooltip on the whole field."
        >
            <Tooltip>
                <template #default="{ trigger }">
                    <Field v-bind="trigger" class="w-full max-w-sm">
                        <FieldLabel for="field-api-key">API key</FieldLabel>
                        <Input
                            id="field-api-key"
                            color="gray"
                            readonly
                            class="rounded-md font-mono"
                            default-value="sk_live_••••••••4242"
                        />
                    </Field>
                </template>
                <template #tooltip>Generated in your account settings</template>
            </Tooltip>
        </DemoSection>

        <DemoSection
            title="Inline"
            description="FieldContent groups the label, help and error beside the control. Write the control first to put it on the left."
        >
            <div class="flex w-full max-w-lg flex-col gap-4">
                <FieldInline>
                    <FieldContent>
                        <FieldLabel for="field-public">Public profile</FieldLabel>
                        <FieldHelp>Anyone can see your name and avatar.</FieldHelp>
                    </FieldContent>
                    <Switch id="field-public" default-checked />
                </FieldInline>

                <FieldInline>
                    <FieldContent>
                        <FieldLabel for="field-language">Language</FieldLabel>
                        <FieldHelp>Used for emails and the interface.</FieldHelp>
                    </FieldContent>
                    <Select
                        id="field-language"
                        default-value="English"
                        size="sm"
                        class="rounded-md ring-1 ring-inset"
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
            <div class="flex flex-col gap-2">
                <FieldLabel for="field-blocks">FieldLabel</FieldLabel>
                <FieldHelp>FieldHelp, with a <a href="#building-blocks">link</a>.</FieldHelp>
                <FieldError error="FieldError, with a message." />
            </div>
        </DemoSection>

        <DemoSection title="Form" description="Everything together.">
            <form class="grid w-full max-w-xl gap-5 sm:grid-cols-2" @submit.prevent>
                <Field>
                    <FieldLabel for="form-first-name">First name</FieldLabel>
                    <Input
                        id="form-first-name"
                        class="rounded-md ring-1 ring-inset"
                        default-value="Jane"
                    />
                </Field>

                <Field>
                    <FieldLabel for="form-last-name">Last name</FieldLabel>
                    <Input
                        id="form-last-name"
                        class="rounded-md ring-1 ring-inset"
                        default-value="Doe"
                    />
                </Field>

                <Field class="sm:col-span-2">
                    <FieldLabel for="form-email">Email</FieldLabel>
                    <InputGroup class="rounded-md ring-1 ring-inset ring-rose-500">
                        <InputIcon>
                            <iconify-icon icon="lucide:mail"></iconify-icon>
                        </InputIcon>
                        <input id="form-email" type="email" value="jane@" aria-invalid="true" />
                    </InputGroup>
                    <FieldError error="Please enter a valid email address." />
                </Field>

                <Field>
                    <FieldLabel for="form-country">Country</FieldLabel>
                    <Select
                        id="form-country"
                        default-value="France"
                        class="rounded-md ring-1 ring-inset"
                    >
                        <option>France</option>
                        <option>Belgium</option>
                        <option>Switzerland</option>
                    </Select>
                </Field>

                <Field>
                    <FieldLabel for="form-postal-code">Postal code</FieldLabel>
                    <Input
                        id="form-postal-code"
                        class="rounded-md ring-1 ring-inset"
                        default-value="75001"
                    />
                </Field>

                <Field class="sm:col-span-2">
                    <FieldLabel for="form-message">Message</FieldLabel>
                    <Textarea
                        id="form-message"
                        v-model="message"
                        color="white"
                        autosized
                        class="min-h-20 rounded-md ring-1 ring-inset"
                    />
                    <FieldHelp>Optional.</FieldHelp>
                </Field>

                <label class="flex gap-2 text-sm sm:col-span-2">
                    <Checkbox name="form-terms" default-checked />
                    I agree to the terms and privacy policy.
                </label>

                <div class="flex justify-end gap-2 sm:col-span-2">
                    <Button color="white" class="rounded-md ring-1 ring-inset">
                        <ButtonContent>Cancel</ButtonContent>
                    </Button>
                    <Button type="submit" color="black" class="rounded-md">
                        <ButtonContent>Save</ButtonContent>
                    </Button>
                </div>
            </form>
        </DemoSection>
    </DemoPage>
</template>
