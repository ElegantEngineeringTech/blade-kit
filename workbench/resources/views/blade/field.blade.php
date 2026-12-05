@php
    // Demo only: fake a failed validation so x-kit::field.error has messages to render.
    view()->share(
        'errors',
        (new \Illuminate\Support\ViewErrorBag())->put(
            'default',
            new \Illuminate\Support\MessageBag([
                'email' => 'This email address is already taken.',
                'password' => 'The password must contain at least one number. <a href="#">See the rules</a>.',
                'form_email' => 'Please enter a valid email address.',
            ]),
        ),
    );
@endphp

<x-demo.page title="Field"
    description="Layout helpers for form controls: a label, the control, help text and the validation error from the error bag, stacked or inline."
    :tags="['x-kit::field', 'x-kit::field.inline', 'x-kit::field.label', 'x-kit::field.help', 'x-kit::field.error']">

    <x-demo.section title="Label" description="for links the label to the control.">
        <x-kit::field label="Full name" for="field-name" class="w-full max-w-sm">
            <x-kit::input.base id="field-name" color="white" class="rounded-md ring-1 ring-inset" placeholder="Jane Doe" />
        </x-kit::field>
    </x-demo.section>

    <x-demo.section title="Help text">
        <x-kit::field label="Username" for="field-username" help="Letters, numbers and underscores only." class="w-full max-w-sm">
            <x-kit::input color="white" class="items-center rounded-md ring-1 ring-inset">
                <x-slot:start>
                    <span class="pl-3 text-gray-500">@</span>
                </x-slot:start>
                <input id="field-username" type="text" class="pl-1" placeholder="jane_doe" />
            </x-kit::input>
        </x-kit::field>
    </x-demo.section>

    <x-demo.section title="Error" description="error takes the field name and renders the first message for it from $errors. Links in the message are underlined.">
        <div class="grid w-full items-start gap-6 sm:grid-cols-2">
        <x-kit::field label="Email" for="field-email" error="email">
            <x-kit::input.base id="field-email" type="email" color="white" aria-invalid="true"
                class="rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500" value="jane@example.com" />
        </x-kit::field>

        <x-kit::field label="Password" for="field-password" help="At least 8 characters." error="password">
            <x-kit::input.base id="field-password" type="password" color="white" aria-invalid="true"
                class="rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500" value="password" />
        </x-kit::field>
        </div>
    </x-demo.section>

    <x-demo.section title="Tooltip" description="tooltip adds a hover tooltip on the whole field.">
        <x-kit::field label="API key" for="field-api-key" tooltip="Generated in your account settings" class="w-full max-w-sm">
            <x-kit::input.base id="field-api-key" color="gray" readonly class="rounded-md font-mono ring-1 ring-inset"
                value="sk_live_••••••••4242" />
        </x-kit::field>
    </x-demo.section>

    <x-demo.section title="Inline" description="x-kit::field.inline puts label, help and error on the left and the control on the right.">
        <div class="flex w-full max-w-lg flex-col gap-4">
            <x-kit::field.inline label="Public profile" help="Anyone can see your name and avatar." for="field-public">
                <x-kit::switch id="field-public" checked />
            </x-kit::field.inline>

            <x-kit::field.inline label="Language" help="Used for emails and the interface." for="field-language">
                <x-kit::select id="field-language" size="sm" color="white" class="rounded-md ring-1 ring-inset">
                    <option>English</option>
                    <option>Français</option>
                </x-kit::select>
            </x-kit::field.inline>
        </div>
    </x-demo.section>

    <x-demo.section title="Building blocks" description="Use label, help and error on their own for custom layouts.">
        <div class="flex flex-col gap-2">
            <x-kit::field.label for="field-blocks">x-kit::field.label</x-kit::field.label>
            <x-kit::field.help>x-kit::field.help, with a <a href="#building-blocks">link</a>.</x-kit::field.help>
            <x-kit::field.error error="form_email" />
        </div>
    </x-demo.section>

    <x-demo.section title="Form" description="Everything together.">
        <form class="grid w-full max-w-xl gap-5 sm:grid-cols-2" x-on:submit.prevent>
            <x-kit::field label="First name" for="form-first-name">
                <x-kit::input.base id="form-first-name" color="white" class="rounded-md ring-1 ring-inset" value="Jane" />
            </x-kit::field>

            <x-kit::field label="Last name" for="form-last-name">
                <x-kit::input.base id="form-last-name" color="white" class="rounded-md ring-1 ring-inset" value="Doe" />
            </x-kit::field>

            <x-kit::field label="Email" for="form-email" error="form_email" class="sm:col-span-2">
                <x-kit::input color="white" class="items-center rounded-md ring-1 ring-inset ring-rose-500">
                    <x-kit::input.icon>
                        <iconify-icon icon="heroicons:envelope"></iconify-icon>
                    </x-kit::input.icon>
                    <input id="form-email" type="email" value="jane@" aria-invalid="true" />
                </x-kit::input>
            </x-kit::field>

            <x-kit::field label="Country" for="form-country">
                <x-kit::select id="form-country" color="white" class="rounded-md ring-1 ring-inset">
                    <option>France</option>
                    <option>Belgium</option>
                    <option>Switzerland</option>
                </x-kit::select>
            </x-kit::field>

            <x-kit::field label="Postal code" for="form-postal-code">
                <x-kit::input.base id="form-postal-code" color="white" class="rounded-md ring-1 ring-inset" value="75001" />
            </x-kit::field>

            <x-kit::field label="Message" for="form-message" help="Optional." class="sm:col-span-2">
                <x-kit::textarea id="form-message" color="white" autosized class="min-h-20 rounded-md ring-1 ring-inset" />
            </x-kit::field>

            <label class="flex gap-2 text-sm sm:col-span-2">
                <x-kit::checkbox name="form-terms" checked />
                I agree to the terms and privacy policy.
            </label>

            <div class="flex justify-end gap-2 sm:col-span-2">
                <x-kit::button color="white" class="rounded-md ring-1 ring-inset">Cancel</x-kit::button>
                <x-kit::button type="submit" color="black" class="rounded-md">Save</x-kit::button>
            </div>
        </form>
    </x-demo.section>

</x-demo.page>
