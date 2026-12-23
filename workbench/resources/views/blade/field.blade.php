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
    description="Lays out a form control with its label, help text and validation error, stacked or inline. Compose the parts you need, in the order you want."
    :tags="['x-kit::field', 'x-kit::field.inline', 'x-kit::field.content', 'x-kit::field.label', 'x-kit::field.help', 'x-kit::field.error']">

    <x-demo.section title="Label" description="for links the label to the control.">
        <x-kit::field class="w-full max-w-sm">
            <x-kit::field.label for="field-name">Full name</x-kit::field.label>
            <x-kit::input.base id="field-name" color="white" class="rounded-md ring-1 ring-inset" placeholder="Jane Doe" />
        </x-kit::field>
    </x-demo.section>

    <x-demo.section title="Help text">
        <x-kit::field class="w-full max-w-sm">
            <x-kit::field.label for="field-username">Username</x-kit::field.label>
            <x-kit::input color="white" class="rounded-md ring-1 ring-inset">
                <span class="pl-3 text-gray-500">@</span>
                <input id="field-username" type="text" class="pl-1" placeholder="jane_doe" />
            </x-kit::input>
            <x-kit::field.help>Letters, numbers and underscores only.</x-kit::field.help>
        </x-kit::field>
    </x-demo.section>

    <x-demo.section title="Error" description="error takes the field name and renders the first message for it from $errors. Links in the message are underlined.">
        <div class="grid w-full items-start gap-6 sm:grid-cols-2">
        <x-kit::field>
            <x-kit::field.label for="field-email">Email</x-kit::field.label>
            <x-kit::input.base id="field-email" type="email" color="white" aria-invalid="true"
                class="rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500" value="jane@example.com" />
            <x-kit::field.error error="email" />
        </x-kit::field>

        <x-kit::field>
            <x-kit::field.label for="field-password">Password</x-kit::field.label>
            <x-kit::input.base id="field-password" type="password" color="white" aria-invalid="true"
                class="rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500" value="password" />
            <x-kit::field.help>At least 8 characters.</x-kit::field.help>
            <x-kit::field.error error="password" />
        </x-kit::field>
        </div>
    </x-demo.section>

    <x-demo.section title="Tooltip" description="Add x-tooltip.raw to get an Alpine tooltip on the whole field.">
        <x-kit::field class="w-full max-w-sm" x-tooltip.raw="Generated in your account settings">
            <x-kit::field.label for="field-api-key">API key</x-kit::field.label>
            <x-kit::input.base id="field-api-key" color="gray" readonly class="rounded-md font-mono"
                value="sk_live_••••••••4242" />
        </x-kit::field>
    </x-demo.section>

    <x-demo.section title="Inline" description="x-kit::field.content groups the label, help and error beside the control. Write the control first to put it on the left.">
        <div class="flex w-full max-w-lg flex-col gap-4">
            <x-kit::field.inline>
                <x-kit::field.content>
                    <x-kit::field.label for="field-public">Public profile</x-kit::field.label>
                    <x-kit::field.help>Anyone can see your name and avatar.</x-kit::field.help>
                </x-kit::field.content>
                <x-kit::switch id="field-public" checked />
            </x-kit::field.inline>

            <x-kit::field.inline>
                <x-kit::field.content>
                    <x-kit::field.label for="field-language">Language</x-kit::field.label>
                    <x-kit::field.help>Used for emails and the interface.</x-kit::field.help>
                </x-kit::field.content>
                <x-kit::select id="field-language" size="sm" color="white" class="rounded-md ring-1 ring-inset">
                    <option>English</option>
                    <option>Français</option>
                </x-kit::select>
            </x-kit::field.inline>
        </div>
    </x-demo.section>

    <x-demo.section title="Building blocks" description="Every part also works on its own, for custom layouts.">
        <div class="flex flex-col gap-2">
            <x-kit::field.label for="field-blocks">x-kit::field.label</x-kit::field.label>
            <x-kit::field.help>x-kit::field.help, with a <a href="#building-blocks">link</a>.</x-kit::field.help>
            <x-kit::field.error error="form_email" />
        </div>
    </x-demo.section>

    <x-demo.section title="Form" description="Everything together.">
        <form class="grid w-full max-w-xl gap-5 sm:grid-cols-2" x-on:submit.prevent>
            <x-kit::field>
                <x-kit::field.label for="form-first-name">First name</x-kit::field.label>
                <x-kit::input.base id="form-first-name" color="white" class="rounded-md ring-1 ring-inset" value="Jane" />
            </x-kit::field>

            <x-kit::field>
                <x-kit::field.label for="form-last-name">Last name</x-kit::field.label>
                <x-kit::input.base id="form-last-name" color="white" class="rounded-md ring-1 ring-inset" value="Doe" />
            </x-kit::field>

            <x-kit::field class="sm:col-span-2">
                <x-kit::field.label for="form-email">Email</x-kit::field.label>
                <x-kit::input color="white" class="rounded-md ring-1 ring-inset ring-rose-500">
                    <x-kit::input.icon>
                        <iconify-icon icon="lucide:mail"></iconify-icon>
                    </x-kit::input.icon>
                    <input id="form-email" type="email" value="jane@" aria-invalid="true" />
                </x-kit::input>
                <x-kit::field.error error="form_email" />
            </x-kit::field>

            <x-kit::field>
                <x-kit::field.label for="form-country">Country</x-kit::field.label>
                <x-kit::select id="form-country" color="white" class="rounded-md ring-1 ring-inset">
                    <option>France</option>
                    <option>Belgium</option>
                    <option>Switzerland</option>
                </x-kit::select>
            </x-kit::field>

            <x-kit::field>
                <x-kit::field.label for="form-postal-code">Postal code</x-kit::field.label>
                <x-kit::input.base id="form-postal-code" color="white" class="rounded-md ring-1 ring-inset" value="75001" />
            </x-kit::field>

            <x-kit::field class="sm:col-span-2">
                <x-kit::field.label for="form-message">Message</x-kit::field.label>
                <x-kit::textarea id="form-message" color="white" autosized class="min-h-20 rounded-md ring-1 ring-inset" />
                <x-kit::field.help>Optional.</x-kit::field.help>
            </x-kit::field>

            <label class="flex gap-2 text-sm sm:col-span-2">
                <x-kit::checkbox name="form-terms" checked />
                I agree to the terms and privacy policy.
            </label>

            <div class="flex justify-end gap-2 sm:col-span-2">
                <x-kit::button color="white" class="rounded-md ring-1 ring-inset">
                    <x-kit::button.content>Cancel</x-kit::button.content>
                </x-kit::button>
                <x-kit::button type="submit" color="black" class="rounded-md">
                    <x-kit::button.content>Save</x-kit::button.content>
                </x-kit::button>
            </div>
        </form>
    </x-demo.section>

</x-demo.page>
