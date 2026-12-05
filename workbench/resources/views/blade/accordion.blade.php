@php
    $faq = [
        'What is Blade Kit?' => 'A collection of Blade components with sensible defaults, styled through data attributes and utility classes.',
        'Do I need Alpine.js?' => 'Only for interactive components such as popovers, accordions, ranges and the copy button.',
        'Can I use it with Livewire?' => 'Yes. Buttons with wire:target even get their loading state automatically.',
    ];
@endphp

<x-demo.page title="Accordion"
    description="A disclosure that shows and hides its content with x-collapse. Pass your own trigger in the button slot; it exposes expanded to its children."
    :tags="['x-kit::accordion', 'x-kit::accordion.button']">

    <x-demo.section title="Basic" description="Collapsed by default. x-kit::accordion.button wires the click handler and aria attributes.">
        <x-kit::accordion class="w-full max-w-md rounded-lg ring-1 ring-gray-200">
            <x-slot:button>
                <x-kit::accordion.button color="transparent" class="w-full font-semibold">
                    Shipping details
                    <x-slot:icon-right class="ml-auto transition-transform" x-bind:class="expanded && 'rotate-180'">
                        <iconify-icon icon="heroicons:chevron-down"></iconify-icon>
                    </x-slot:icon-right>
                </x-kit::accordion.button>
            </x-slot:button>

            <p class="px-3 pb-3 text-sm text-gray-600">
                Orders ship within 2 business days. You will receive a tracking link by email.
            </p>
        </x-kit::accordion>
    </x-demo.section>

    <x-demo.section title="Expanded" description="Open on first render with the expanded prop.">
        <x-kit::accordion expanded class="w-full max-w-md rounded-lg ring-1 ring-gray-200">
            <x-slot:button>
                <x-kit::accordion.button color="transparent" class="w-full font-semibold">
                    Order summary
                    <x-slot:icon-right class="ml-auto transition-transform" x-bind:class="expanded && 'rotate-180'">
                        <iconify-icon icon="heroicons:chevron-down"></iconify-icon>
                    </x-slot:icon-right>
                </x-kit::accordion.button>
            </x-slot:button>

            <dl class="grid grid-cols-2 gap-1 px-3 pb-3 text-sm">
                <dt class="text-gray-500">Subtotal</dt>
                <dd class="text-right">€48.00</dd>
                <dt class="text-gray-500">Shipping</dt>
                <dd class="text-right">€4.90</dd>
                <dt class="font-semibold">Total</dt>
                <dd class="text-right font-semibold">€52.90</dd>
            </dl>
        </x-kit::accordion>
    </x-demo.section>

    <x-demo.section title="FAQ list" description="Stack accordions inside a divided container.">
        <div class="w-full max-w-xl divide-y divide-gray-200 rounded-lg ring-1 ring-gray-200">
            @foreach ($faq as $question => $answer)
                <x-kit::accordion>
                    <x-slot:button>
                        <x-kit::accordion.button color="transparent" size="lg" class="w-full text-left font-semibold">
                            {{ $question }}
                            <x-slot:icon-right class="ml-auto">
                                <iconify-icon icon="heroicons:plus" x-show="!expanded"></iconify-icon>
                                <iconify-icon icon="heroicons:minus" x-show="expanded" x-cloak></iconify-icon>
                            </x-slot:icon-right>
                        </x-kit::accordion.button>
                    </x-slot:button>

                    <p class="px-3 pb-3 text-gray-600">{{ $answer }}</p>
                </x-kit::accordion>
            @endforeach
        </div>
    </x-demo.section>

    <x-demo.section title="Separated cards" description="Same component, styled as individual cards with a leading icon.">
        <div class="flex w-full max-w-xl flex-col gap-2">
            @foreach (['heroicons:user' => 'Account', 'heroicons:bell' => 'Notifications', 'heroicons:lock-closed' => 'Privacy'] as $icon => $title)
                <x-kit::accordion class="rounded-lg bg-white shadow-sm ring-1 ring-gray-200" :expanded="$loop->first">
                    <x-slot:button>
                        <x-kit::accordion.button color="transparent" class="w-full rounded-lg font-semibold">
                            <x-slot:icon>
                                <iconify-icon icon="{{ $icon }}"></iconify-icon>
                            </x-slot:icon>
                            {{ $title }}
                            <x-slot:icon-right class="ml-auto text-gray-400 transition-transform"
                                x-bind:class="expanded && 'rotate-90'">
                                <iconify-icon icon="heroicons:chevron-right"></iconify-icon>
                            </x-slot:icon-right>
                        </x-kit::accordion.button>
                    </x-slot:button>

                    <div class="flex flex-col gap-2 border-t border-gray-200 p-3 text-sm">
                        <label class="flex items-center justify-between gap-3">
                            Enable {{ strtolower($title) }} settings
                            <x-kit::switch :checked="$loop->first" />
                        </label>
                    </div>
                </x-kit::accordion>
            @endforeach
        </div>
    </x-demo.section>

    <x-demo.section title="Custom trigger" description="Any element in the button slot can toggle expanded, not only x-kit::accordion.button.">
        <x-kit::accordion class="w-full max-w-md">
            <x-slot:button>
                <button type="button" class="text-sm font-semibold text-sky-600 hover:underline"
                    x-on:click="expanded = !expanded" x-bind:aria-expanded="expanded"
                    x-bind:aria-controls="$id('accordion')"
                    x-text="expanded ? 'Hide advanced options' : 'Show advanced options'">
                </button>
            </x-slot:button>

            <div class="mt-3 flex flex-col gap-3">
                <x-kit::field label="Webhook URL" for="accordion-webhook">
                    <x-kit::input.base id="accordion-webhook" color="white" class="rounded-md ring-1 ring-inset"
                        placeholder="https://" />
                </x-kit::field>
            </div>
        </x-kit::accordion>
    </x-demo.section>

</x-demo.page>
