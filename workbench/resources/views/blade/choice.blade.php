<x-demo.page title="Choice"
    description="A bare container and composable item building blocks for radio, checkbox or switch lists. Style the container yourself with Tailwind utilities."
    :tags="[
        'x-kit::choice',
        'x-kit::choice.item',
        'x-kit::choice.control',
        'x-kit::choice.content',
        'x-kit::choice.label',
        'x-kit::choice.help',
    ]">

    <x-demo.section title="Radio list"
        description="Wrap the input and content in choice.control so the row stays clickable with no id/for needed, while trailing buttons sit outside the label.">
        <x-kit::field class="w-full max-w-2xl">
            <x-kit::field.label>Type de contrat</x-kit::field.label>

            <x-kit::choice class="shadow-xs rounded-lg bg-white ring-1 ring-gray-200">
                <x-kit::choice.item>
                    <x-kit::choice.control>
                        <x-kit::radio name="contract" value="youdji" />
                        <x-kit::choice.content>
                            <x-kit::choice.label>Contrat Youdji</x-kit::choice.label>
                            <x-kit::choice.help>Pré-rempli · e-signature</x-kit::choice.help>
                        </x-kit::choice.content>
                    </x-kit::choice.control>
                </x-kit::choice.item>

                <x-kit::choice.item>
                    <x-kit::choice.control>
                        <x-kit::radio name="contract" value="acme" checked />
                        <x-kit::choice.content>
                            <x-kit::choice.label>Acme - FR</x-kit::choice.label>
                            <x-kit::choice.help>Contrat client · e-signature</x-kit::choice.help>
                        </x-kit::choice.content>
                    </x-kit::choice.control>
                    <div class="flex shrink-0 items-center gap-3 pe-1">
                        <span class="text-sm text-gray-500">
                            Réf. <strong class="font-semibold text-gray-900">C-512</strong>
                        </span>
                        <x-kit::button size="xs" color="white" class="rounded-md">
                            <x-kit::button.content>Prévisualiser</x-kit::button.content>
                        </x-kit::button>
                    </div>
                </x-kit::choice.item>

                <x-kit::choice.item>
                    <x-kit::choice.control>
                        <x-kit::radio name="contract" value="other" />
                        <x-kit::choice.content>
                            <x-kit::choice.label>Autre contrat</x-kit::choice.label>
                            <x-kit::choice.help>Déposer un PDF</x-kit::choice.help>
                        </x-kit::choice.content>
                    </x-kit::choice.control>
                </x-kit::choice.item>
            </x-kit::choice>
        </x-kit::field>
    </x-demo.section>

    <x-demo.section title="Sizes" description="Matches button, input and select heights at every size (2xs to xl).">
        <div class="flex w-full max-w-md flex-col gap-3">
            @foreach (['2xs', 'xs', 'sm', 'md', 'lg', 'xl'] as $size)
                <div class="flex items-center gap-3">
                    <span class="w-8 shrink-0 font-mono text-xs text-gray-500">{{ $size }}</span>
                    <x-kit::choice :size="$size" class="grow rounded-lg bg-white ring-1 ring-gray-200">
                        <x-kit::choice.item>
                            <x-kit::choice.control>
                                <x-kit::radio :name="'choice-size-' . $size" checked />
                                <x-kit::choice.content>
                                    <x-kit::choice.label>Choice {{ $size }}</x-kit::choice.label>
                                    <x-kit::choice.help>Helper text</x-kit::choice.help>
                                </x-kit::choice.content>
                            </x-kit::choice.control>
                        </x-kit::choice.item>
                    </x-kit::choice>
                </div>
            @endforeach
        </div>
    </x-demo.section>

    <x-demo.section title="Stacked helper"
        description="Add flex-col on choice.content to stack the helper below the label, and items-start on choice.control to align the radio with the first line.">
        <x-kit::choice class="w-full max-w-md rounded-lg bg-white ring-1 ring-gray-200">
            @foreach ([['Public', 'Anyone on the internet can view this project.'], ['Team', 'Only members of your workspace have access.'], ['Private', 'Only you can see and edit this project.']] as [$title, $help])
                <x-kit::choice.item>
                    <x-kit::choice.control class="items-start">
                        <x-kit::radio name="choice-privacy" :value="$title" :checked="$loop->index === 1" />
                        <x-kit::choice.content class="flex-col">
                            <x-kit::choice.label>{{ $title }}</x-kit::choice.label>
                            <x-kit::choice.help>{{ $help }}</x-kit::choice.help>
                        </x-kit::choice.content>
                    </x-kit::choice.control>
                </x-kit::choice.item>
            @endforeach
        </x-kit::choice>
    </x-demo.section>

    <x-demo.section title="Checkboxes and disabled"
        description="Works with checkboxes or switches too. Disabled inputs dim the row and disable hover.">
        <x-kit::choice class="w-full max-w-md rounded-lg bg-white ring-1 ring-gray-200">
            <x-kit::choice.item>
                <x-kit::choice.control>
                    <x-kit::checkbox name="choice-notifications[]" value="email" checked />
                    <x-kit::choice.content>
                        <x-kit::choice.label>Email</x-kit::choice.label>
                        <x-kit::choice.help>Daily summary</x-kit::choice.help>
                    </x-kit::choice.content>
                </x-kit::choice.control>
            </x-kit::choice.item>

            <x-kit::choice.item>
                <x-kit::choice.control>
                    <x-kit::checkbox name="choice-notifications[]" value="push" />
                    <x-kit::choice.content>
                        <x-kit::choice.label>Push</x-kit::choice.label>
                        <x-kit::choice.help>Instant alerts</x-kit::choice.help>
                    </x-kit::choice.content>
                </x-kit::choice.control>
            </x-kit::choice.item>

            <x-kit::choice.item>
                <x-kit::choice.control>
                    <x-kit::checkbox name="choice-notifications[]" value="sms" disabled />
                    <x-kit::choice.content>
                        <x-kit::choice.label>SMS</x-kit::choice.label>
                        <x-kit::choice.help>Unavailable on this plan</x-kit::choice.help>
                    </x-kit::choice.content>
                </x-kit::choice.control>
            </x-kit::choice.item>
        </x-kit::choice>
    </x-demo.section>

    <x-demo.section title="Colors"
        description="Set color on choice (or override it on a single choice.item) to color the checked left indicator. Use transparent to hide it.">
        <div class="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
            @foreach (['black', 'gray', 'sky', 'emerald', 'rose', 'purple', 'amber', 'transparent'] as $color)
                <x-kit::choice :color="$color" class="rounded-lg bg-white ring-1 ring-gray-200">
                    <x-kit::choice.item>
                        <x-kit::choice.control>
                            <x-kit::radio :name="'choice-color-' . $color" :value="$color" checked />
                            <x-kit::choice.content>
                                <x-kit::choice.label>{{ $color }}</x-kit::choice.label>
                            </x-kit::choice.content>
                        </x-kit::choice.control>
                    </x-kit::choice.item>
                </x-kit::choice>
            @endforeach
        </div>
    </x-demo.section>

</x-demo.page>
