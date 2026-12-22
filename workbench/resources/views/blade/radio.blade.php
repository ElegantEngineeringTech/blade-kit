@php
    $colors = ['text-black', 'text-gray-500', 'text-sky-500', 'text-emerald-500', 'text-rose-500', 'text-purple-500', 'text-yellow-500', 'text-amber-500'];
    $sizes = ['text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl'];
@endphp

<x-demo.page title="Radio"
    description="A native radio sized in em, so it scales with text and aligns with the first line of its label. The checked color is the current text color."
    :tags="['x-kit::radio']">

    <x-demo.section title="States">
        <x-demo.item label="unchecked">
            <x-kit::radio name="radio-states-1" aria-label="Unchecked" />
        </x-demo.item>
        <x-demo.item label="checked">
            <x-kit::radio name="radio-states-2" checked aria-label="Checked" />
        </x-demo.item>
        <x-demo.item label="disabled">
            <x-kit::radio name="radio-states-3" disabled class="disabled:opacity-50" aria-label="Disabled" />
        </x-demo.item>
        <x-demo.item label="disabled + checked">
            <x-kit::radio name="radio-states-4" disabled checked class="disabled:opacity-50"
                aria-label="Disabled and checked" />
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Colors" description="Set a text color class on the radio.">
        @foreach ($colors as $color)
            <x-demo.item :label="$color">
                <x-kit::radio :name="'radio-color-' . $loop->index" checked :class="$color" aria-label="{{ $color }}" />
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Sizes" description="Size follows font-size.">
        @foreach ($sizes as $size)
            <x-demo.item :label="$size">
                <label class="{{ $size }} flex gap-2">
                    <x-kit::radio :name="'radio-size-' . $loop->index" checked />
                    Label
                </label>
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Group" description="Same name, one value. Stack them vertically or lay them out in a row.">
        <fieldset class="flex flex-col gap-2">
            <legend class="mb-2 text-sm font-semibold">Delivery</legend>
            @foreach (['Standard' => 'standard', 'Express' => 'express', 'Pick up in store' => 'pickup'] as $label => $value)
                <label class="flex gap-2">
                    <x-kit::radio name="radio-delivery" :value="$value" :checked="$loop->first" />
                    {{ $label }}
                </label>
            @endforeach
        </fieldset>

        <fieldset class="flex flex-col gap-2">
            <legend class="mb-2 text-sm font-semibold">Theme</legend>
            <div class="flex gap-4">
                @foreach (['Light', 'Dark', 'System'] as $theme)
                    <label class="flex gap-2">
                        <x-kit::radio name="radio-theme" :value="$theme" :checked="$theme === 'System'" />
                        {{ $theme }}
                    </label>
                @endforeach
            </div>
        </fieldset>
    </x-demo.section>

    <x-demo.section title="With description">
        <fieldset class="flex max-w-md flex-col gap-4">
            <legend class="sr-only">Privacy</legend>
            @foreach (['Public' => 'Anyone can see this project.', 'Team' => 'Only members of your team can see it.', 'Private' => 'Only you can see it.'] as $title => $help)
                <label class="flex gap-3">
                    <x-kit::radio name="radio-privacy" :value="$title" :checked="$loop->index === 1" />
                    <span>
                        <span class="block font-semibold">{{ $title }}</span>
                        <span class="block text-sm text-gray-500">{{ $help }}</span>
                    </span>
                </label>
            @endforeach
        </fieldset>
    </x-demo.section>

</x-demo.page>
