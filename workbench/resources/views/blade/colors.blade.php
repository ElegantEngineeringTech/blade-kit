@php
    $accentColors = array_diff($demoColors, ['glass', 'transparent']);
@endphp

<x-demo.page title="Colors"
    description="Every component with a color, side by side. With the same color and variant, they all match."
    :tags="['x-kit::button', 'x-kit::tag', 'x-kit::input.base', 'x-kit::input', 'x-kit::select', 'x-kit::textarea', 'x-kit::alert', 'x-kit::badge', 'x-kit::switch', 'x-kit::range']">

    <x-demo.section title="Same color" class="gap-y-10"
        description="The components touch, so a different background shows as a seam. The second button is a white one with color-checked. When elevated, text fields have no gradient, on purpose.">
        @foreach ($demoVariants as $variant)
            <x-demo.matrix :columns="[$variant]">
                @foreach ($demoColors as $color)
                    <x-demo.matrix-row :label="$color">
                        <x-demo.matrix-cell :color="$color">
                            <div class="flex">
                                <x-kit::button :color="$color" :variant="$variant">
                                    <x-kit::button.content>Button</x-kit::button.content>
                                </x-kit::button>

                                <x-kit::button tag="label" color="white" :color-checked="$color" :variant-checked="$variant">
                                    <input type="checkbox" name="colors-checked[]" value="{{ $color }}-{{ $variant }}" checked />
                                    <x-kit::button.content>Checked</x-kit::button.content>
                                </x-kit::button>

                                <x-kit::tag :color="$color" :variant="$variant" size="md">
                                    <x-kit::tag.icon>
                                        <iconify-icon icon="lucide:tag"></iconify-icon>
                                    </x-kit::tag.icon>
                                    <x-kit::tag.content>Tag</x-kit::tag.content>
                                </x-kit::tag>

                                <x-kit::input.base :color="$color" :variant="$variant" class="w-20" placeholder="Input"
                                    aria-label="{{ $color }} {{ $variant }} input" />

                                <x-kit::input :color="$color" :variant="$variant" class="w-28">
                                    <x-kit::input.icon>
                                        <iconify-icon icon="lucide:search"></iconify-icon>
                                    </x-kit::input.icon>
                                    <input type="text" placeholder="Group" aria-label="{{ $color }} {{ $variant }} input group" />
                                </x-kit::input>

                                <x-kit::select :color="$color" :variant="$variant" aria-label="{{ $color }} {{ $variant }} select">
                                    <option>Select</option>
                                </x-kit::select>

                                <x-kit::textarea :color="$color" :variant="$variant" class="w-24 resize-none"
                                    placeholder="Textarea" aria-label="{{ $color }} {{ $variant }} textarea" />

                                <x-kit::alert :color="$color" :variant="$variant" size="md">
                                    <x-kit::alert.icon>
                                        <iconify-icon icon="lucide:info"></iconify-icon>
                                    </x-kit::alert.icon>
                                    <x-kit::alert.content>Alert</x-kit::alert.content>
                                </x-kit::alert>
                            </div>

                            <x-kit::badge :color="$color" :variant="$variant" :count="3" />
                        </x-demo.matrix-cell>
                    </x-demo.matrix-row>
                @endforeach
            </x-demo.matrix>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Accent"
        description="Switch and range have no variant: they only use the strong shade of the color. For gray, it is darker than the solid background.">
        <x-demo.matrix :columns="['accent']">
            @foreach ($accentColors as $color)
                <x-demo.matrix-row :label="$color">
                    <x-demo.matrix-cell :color="$color">
                        <x-kit::switch :color="$color" checked aria-label="{{ $color }} switch" />

                        <x-kit::range :color="$color" class="w-48 rounded-full">
                            <x-kit::range.input min="0" max="100" value="60" class="w-full" x-model="value" x-ref="input"
                                aria-label="{{ $color }} range" />
                            <x-kit::range.progress />
                        </x-kit::range>
                    </x-demo.matrix-cell>
                </x-demo.matrix-row>
            @endforeach
        </x-demo.matrix>
    </x-demo.section>

</x-demo.page>
