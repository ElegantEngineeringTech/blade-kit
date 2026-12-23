@php
    $sizes = ['xs', 'sm', 'md', 'lg', 'xl'];
@endphp

<x-demo.page title="Textarea"
    description="A multi-line input. One row by default, with optional auto-sizing (field-sizing: content, with a JS fallback). Password managers are told to ignore it."
    :tags="['x-kit::textarea']">

    <x-demo.section title="Rows" description="rows defaults to 1.">
        @foreach ([1, 3, 5] as $rows)
            <x-demo.item :label="'rows=' . $rows">
                <x-kit::textarea color="white" :rows="$rows" class="w-56 rounded-md ring-1 ring-inset"
                    placeholder="Write something…" aria-label="{{ $rows }} rows" />
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Auto-sized" description="Grows with its content. rows has no effect here, so bound the height with min-h-* and max-h-*.">
        <x-demo.item label="autosized">
            <x-kit::textarea color="white" autosized class="w-64 rounded-md ring-1 ring-inset"
                placeholder="Type several lines…" aria-label="Autosized" />
        </x-demo.item>

        <x-demo.item label="autosized + min-h-20 max-h-40">
            <x-kit::textarea color="white" autosized class="max-h-40 min-h-20 w-64 rounded-md ring-1 ring-inset"
                aria-label="Autosized with max height">Line one
Line two
Line three</x-kit::textarea>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Colors" description="Every color in every variant. There is no light style for white, black, glass and transparent: they fall back to solid.">
        <x-demo.matrix :columns="$demoVariants">
            @foreach ($demoColors as $color)
                <x-demo.matrix-row :label="$color">
                    @foreach ($demoVariants as $variant)
                        <x-demo.matrix-cell :color="$color">
                            <x-kit::textarea :color="$color" :variant="$variant" rows="2" class="w-full min-w-40 rounded-md"
                                placeholder="Placeholder" aria-label="{{ $color }} {{ $variant }} textarea" />
                        </x-demo.matrix-cell>
                    @endforeach
                </x-demo.matrix-row>
            @endforeach
        </x-demo.matrix>
    </x-demo.section>

    <x-demo.section title="Sizes">
        @foreach ($sizes as $size)
            <x-demo.item :label="$size">
                <x-kit::textarea :size="$size" color="white" rows="2" class="w-40 rounded-md ring-1 ring-inset"
                    placeholder="Placeholder" aria-label="{{ $size }} textarea" />
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="States">
        <x-demo.item label="disabled">
            <x-kit::textarea color="white" rows="2" disabled class="w-48 rounded-md ring-1 ring-inset disabled:opacity-50"
                aria-label="Disabled">Disabled</x-kit::textarea>
        </x-demo.item>

        <x-demo.item label="readonly">
            <x-kit::textarea color="gray" rows="2" readonly class="w-48 rounded-md"
                aria-label="Read only">Read only</x-kit::textarea>
        </x-demo.item>

        <x-demo.item label="resize-none">
            <x-kit::textarea color="white" rows="2" class="w-48 resize-none rounded-md ring-1 ring-inset"
                placeholder="No resize handle" aria-label="Not resizable" />
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Comment box" description="A transparent auto-sized textarea inside a custom frame with a toolbar.">
        <form class="w-full max-w-lg rounded-lg bg-white ring-1 ring-gray-200 focus-within:ring-gray-400"
            x-on:submit.prevent>
            <x-kit::textarea color="transparent" autosized class="max-h-60 min-h-16 w-full resize-none outline-none"
                placeholder="Add a comment…" aria-label="Comment" />

            <div class="flex items-center justify-between gap-2 p-2">
                <div class="flex gap-1">
                    @foreach (['lucide:paperclip' => 'Attach', 'lucide:smile' => 'Emoji', 'lucide:at-sign' => 'Mention'] as $icon => $label)
                        <x-kit::button size="sm" color="transparent" class="rounded-full text-gray-500 hover:bg-gray-100"
                            x-tooltip.raw="{{ $label }}" aria-label="{{ $label }}">
                            <x-kit::button.icon>
                                <iconify-icon icon="{{ $icon }}"></iconify-icon>
                            </x-kit::button.icon>
                        </x-kit::button>
                    @endforeach
                </div>

                <x-kit::button type="submit" size="sm" color="black" class="rounded-md">
                    <x-kit::button.content>Comment</x-kit::button.content>
                </x-kit::button>
            </div>
        </form>
    </x-demo.section>

</x-demo.page>
