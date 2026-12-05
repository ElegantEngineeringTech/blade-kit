<script setup lang="ts">
import { computed, ref } from "vue";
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
        description="Layout helpers for form controls: a label, the control, help text and an error message, stacked or inline."
        :tags="['Field', 'FieldInline', 'FieldLabel', 'FieldHelp', 'FieldError']"
    >
        <DemoSection title="Label" description="for links the label to the control.">
            <Field label="Full name" for="field-name" class="w-full max-w-sm">
                <Input
                    id="field-name"
                    class="rounded-md ring-1 ring-inset"
                    placeholder="Jane Doe"
                />
            </Field>
        </DemoSection>

        <DemoSection title="Help text">
            <Field
                label="Username"
                for="field-username"
                help="Letters, numbers and underscores only."
                class="w-full max-w-sm"
            >
                <InputGroup class="items-center rounded-md ring-1 ring-inset">
                    <template #start>
                        <span class="pl-3 text-gray-500">@</span>
                    </template>
                    <input id="field-username" type="text" class="pl-1" placeholder="jane_doe" />
                </InputGroup>
            </Field>
        </DemoSection>

        <DemoSection
            title="Error"
            description="error takes a message, or an array of messages and shows the first. Nothing renders without one."
        >
            <div class="grid w-full items-start gap-6 sm:grid-cols-2">
                <Field label="Email" for="field-email" error="This email address is already taken.">
                    <Input
                        id="field-email"
                        type="email"
                        aria-invalid="true"
                        class="rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500"
                        default-value="jane@example.com"
                    />
                </Field>

                <Field
                    label="Password"
                    for="field-password"
                    help="At least 8 characters."
                    :error="['The password must contain at least one number.', 'Too common.']"
                >
                    <Input
                        id="field-password"
                        type="password"
                        aria-invalid="true"
                        class="rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500"
                        default-value="password"
                    />
                </Field>
            </div>
        </DemoSection>

        <DemoSection
            title="Live validation"
            description="Bind error to a computed: the message appears and disappears as you type."
        >
            <Field label="Email" for="field-live-email" :error="emailError" class="w-full max-w-sm">
                <InputGroup
                    class="items-center rounded-md ring-1 ring-inset"
                    :class="emailError ? 'ring-rose-500' : 'ring-emerald-500'"
                >
                    <InputIcon>
                        <iconify-icon
                            :icon="emailError ? 'heroicons:envelope' : 'heroicons:check-circle'"
                        ></iconify-icon>
                    </InputIcon>
                    <input
                        id="field-live-email"
                        v-model="email"
                        type="email"
                        :aria-invalid="!!emailError"
                    />
                </InputGroup>
            </Field>
        </DemoSection>

        <DemoSection
            title="Slots"
            description="label, help and error slots take rich content, such as links (underlined automatically)."
        >
            <Field for="field-slots" class="w-full max-w-sm">
                <template #label>
                    Website <span class="font-normal text-gray-500">(optional)</span>
                </template>
                <Input
                    id="field-slots"
                    class="rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500"
                    default-value="htp://example"
                />
                <template #help> Shown on your <a href="#slots">public profile</a>. </template>
                <template #error>
                    This URL looks wrong. <a href="#slots">See accepted formats</a>.
                </template>
            </Field>
        </DemoSection>

        <DemoSection title="Tooltip" description="tooltip adds a hover tooltip on the whole field.">
            <Field
                label="API key"
                for="field-api-key"
                tooltip="Generated in your account settings"
                class="w-full max-w-sm"
            >
                <Input
                    id="field-api-key"
                    color="gray"
                    readonly
                    class="rounded-md font-mono ring-1 ring-inset"
                    default-value="sk_live_••••••••4242"
                />
            </Field>
        </DemoSection>

        <DemoSection
            title="Inline"
            description="FieldInline puts label, help and error on the left and the control on the right."
        >
            <div class="flex w-full max-w-lg flex-col gap-4">
                <FieldInline
                    label="Public profile"
                    help="Anyone can see your name and avatar."
                    for="field-public"
                >
                    <Switch id="field-public" default-checked />
                </FieldInline>

                <FieldInline
                    label="Language"
                    help="Used for emails and the interface."
                    for="field-language"
                >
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
            description="Use FieldLabel, FieldHelp and FieldError on their own for custom layouts."
        >
            <div class="flex flex-col gap-2">
                <FieldLabel for="field-blocks">FieldLabel</FieldLabel>
                <FieldHelp>FieldHelp, with a <a href="#building-blocks">link</a>.</FieldHelp>
                <FieldError error="FieldError, with a message." />
            </div>
        </DemoSection>

        <DemoSection title="Form" description="Everything together.">
            <form class="grid w-full max-w-xl gap-5 sm:grid-cols-2" @submit.prevent>
                <Field label="First name" for="form-first-name">
                    <Input
                        id="form-first-name"
                        class="rounded-md ring-1 ring-inset"
                        default-value="Jane"
                    />
                </Field>

                <Field label="Last name" for="form-last-name">
                    <Input
                        id="form-last-name"
                        class="rounded-md ring-1 ring-inset"
                        default-value="Doe"
                    />
                </Field>

                <Field
                    label="Email"
                    for="form-email"
                    error="Please enter a valid email address."
                    class="sm:col-span-2"
                >
                    <InputGroup class="items-center rounded-md ring-1 ring-inset ring-rose-500">
                        <InputIcon>
                            <iconify-icon icon="heroicons:envelope"></iconify-icon>
                        </InputIcon>
                        <input id="form-email" type="email" value="jane@" aria-invalid="true" />
                    </InputGroup>
                </Field>

                <Field label="Country" for="form-country">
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

                <Field label="Postal code" for="form-postal-code">
                    <Input
                        id="form-postal-code"
                        class="rounded-md ring-1 ring-inset"
                        default-value="75001"
                    />
                </Field>

                <Field label="Message" for="form-message" help="Optional." class="sm:col-span-2">
                    <Textarea
                        id="form-message"
                        v-model="message"
                        color="white"
                        autosized
                        class="min-h-20 rounded-md ring-1 ring-inset"
                    />
                </Field>

                <label class="flex gap-2 text-sm sm:col-span-2">
                    <Checkbox name="form-terms" default-checked />
                    I agree to the terms and privacy policy.
                </label>

                <div class="flex justify-end gap-2 sm:col-span-2">
                    <Button color="white" class="rounded-md ring-1 ring-inset">Cancel</Button>
                    <Button type="submit" color="black" class="rounded-md">Save</Button>
                </div>
            </form>
        </DemoSection>
    </DemoPage>
</template>
