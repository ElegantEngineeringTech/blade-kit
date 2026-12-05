<x-demo.page title="Input card"
    description="A clickable label that frames a radio or checkbox with rich content. It highlights itself when the input inside is checked."
    :tags="['x-kit::input.card']">

    <x-demo.section title="Radio cards" description="One choice among several.">
        <fieldset class="flex w-full max-w-md flex-col gap-2">
            <legend class="sr-only">Shipping</legend>
            @foreach ([
                ['Standard', '4–6 business days', 'Free'],
                ['Express', '2–3 business days', '€9.90'],
                ['Overnight', 'Next business day', '€24.90'],
            ] as [$name, $delay, $price])
                <x-kit::input.card class="rounded-lg ring-1 ring-inset">
                    <x-kit::radio name="card-shipping" :value="$name" :checked="$loop->first" />
                    <div class="-mt-0.5 grow">
                        <p class="font-semibold">{{ $name }}</p>
                        <p class="text-sm text-gray-500">{{ $delay }}</p>
                    </div>
                    <p class="font-semibold">{{ $price }}</p>
                </x-kit::input.card>
            @endforeach
        </fieldset>
    </x-demo.section>

    <x-demo.section title="Checkbox cards" description="Any number of choices.">
        <fieldset class="grid w-full gap-2 sm:grid-cols-3">
            <legend class="sr-only">Add-ons</legend>
            @foreach (['heroicons:shield-check' => 'Insurance', 'heroicons:gift' => 'Gift wrap', 'heroicons:leaf' => 'Carbon offset'] as $icon => $name)
                <x-kit::input.card class="flex-col rounded-lg ring-1 ring-inset">
                    <div class="flex w-full items-start justify-between">
                        <iconify-icon icon="{{ $icon }}" class="text-2xl"></iconify-icon>
                        <x-kit::checkbox name="card-addons[]" :value="$name" :checked="$loop->index === 1" />
                    </div>
                    <p class="font-semibold">{{ $name }}</p>
                </x-kit::input.card>
            @endforeach
        </fieldset>
    </x-demo.section>

    <x-demo.section title="Pricing plans" description="Hide the radio and let the card carry the state.">
        <fieldset class="grid w-full gap-3 md:grid-cols-3">
            <legend class="sr-only">Plan</legend>
            @foreach ([
                ['Hobby', '€0', 'For side projects.'],
                ['Pro', '€12', 'For professionals and small teams.'],
                ['Business', '€49', 'Advanced controls and support.'],
            ] as [$name, $price, $description])
                <x-kit::input.card
                    class="flex-col gap-1 rounded-xl p-4 ring-1 ring-inset has-checked:bg-sky-50 has-checked:ring-2 has-checked:ring-sky-500">
                    <x-kit::radio name="card-plan" :value="$name" :checked="$name === 'Pro'" class="sr-only" />
                    <p class="font-semibold">{{ $name }}</p>
                    <p><span class="text-3xl font-bold">{{ $price }}</span> <span class="text-sm text-gray-500">/ month</span></p>
                    <p class="text-sm text-gray-500">{{ $description }}</p>
                </x-kit::input.card>
            @endforeach
        </fieldset>
    </x-demo.section>

    <x-demo.section title="Custom checked style" description="Override the defaults with has-checked: utilities.">
        <div class="flex flex-wrap gap-2">
            @foreach (['emerald' => 'has-checked:bg-emerald-50 has-checked:ring-emerald-500 has-checked:text-emerald-900', 'rose' => 'has-checked:bg-rose-50 has-checked:ring-rose-500 has-checked:text-rose-900', 'sky' => 'has-checked:bg-sky-50 has-checked:ring-sky-500 has-checked:text-sky-900'] as $color => $classes)
                <x-kit::input.card class="items-center rounded-full px-4 py-2 ring-1 ring-inset {{ $classes }}">
                    <x-kit::checkbox name="card-colors[]" :value="$color" checked class="text-current" />
                    {{ $color }}
                </x-kit::input.card>
            @endforeach
        </div>
    </x-demo.section>

    <x-demo.section title="Disabled" description="Style a disabled card with has-disabled: utilities.">
        <x-kit::input.card
            class="w-full max-w-md rounded-lg ring-1 ring-inset has-disabled:cursor-not-allowed has-disabled:opacity-50 has-disabled:hover:bg-white">
            <x-kit::radio name="card-disabled" disabled />
            <div class="-mt-0.5">
                <p class="font-semibold">Enterprise</p>
                <p class="text-sm text-gray-500">Contact sales to enable this plan.</p>
            </div>
        </x-kit::input.card>
    </x-demo.section>

</x-demo.page>
