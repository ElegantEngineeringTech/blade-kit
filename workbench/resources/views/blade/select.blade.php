@php
    $sizes = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'];
@endphp

<x-demo.page title="Select" description="A native select with a custom chevron. Keyboard, mobile pickers and forms work out of the box."
    :tags="['x-kit::select', 'x-kit::select.group', 'x-kit::select.icon']">

    <x-demo.section title="Basic">
        <x-kit::select color="white" class="rounded-md ring-1 ring-inset" aria-label="Country">
            <option>France</option>
            <option>Germany</option>
            <option>Italy</option>
            <option>Spain</option>
        </x-kit::select>
    </x-demo.section>

    <x-demo.section title="Colors" description="Every color in every variant. There is no light style for white, black, glass and transparent: they fall back to solid.">
        <x-demo.matrix :columns="$demoVariants">
            @foreach ($demoColors as $color)
                <x-demo.matrix-row :label="$color">
                    @foreach ($demoVariants as $variant)
                        <x-demo.matrix-cell :color="$color">
                            <x-kit::select :color="$color" :variant="$variant" class="w-full min-w-40 rounded-md" aria-label="{{ $color }} {{ $variant }} select">
                                <option>Option</option>
                                <option>Another option</option>
                            </x-kit::select>
                        </x-demo.matrix-cell>
                    @endforeach
                </x-demo.matrix-row>
            @endforeach
        </x-demo.matrix>
    </x-demo.section>

    <x-demo.section title="Sizes">
        @foreach ($sizes as $size)
            <x-demo.item :label="$size">
                <x-kit::select :size="$size" color="white" class="rounded-md ring-1 ring-inset" aria-label="{{ $size }} select">
                    <option>Option</option>
                    <option>Another option</option>
                </x-kit::select>
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Icon"
        description="Put x-kit::select.icon and your own select in x-kit::select.group. Clicking the icon opens the select.">
        <x-demo.item label="white">
            <x-kit::select.group color="white" class="rounded-md ring-1 ring-inset">
                <x-kit::select.icon>
                    <iconify-icon icon="lucide:globe"></iconify-icon>
                </x-kit::select.icon>
                <select aria-label="Country with an icon">
                    <option>France</option>
                    <option>Germany</option>
                    <option>Italy</option>
                    <option>Spain</option>
                </select>
            </x-kit::select.group>
        </x-demo.item>

        <x-demo.item label="elevated">
            <x-kit::select.group color="black" variant="elevated" class="rounded-md">
                <x-kit::select.icon>
                    <iconify-icon icon="lucide:arrow-up-down"></iconify-icon>
                </x-kit::select.icon>
                <select aria-label="Sort with an icon">
                    <option>Newest first</option>
                    <option>Oldest first</option>
                </select>
            </x-kit::select.group>
        </x-demo.item>

        <x-demo.item label="disabled">
            <x-kit::select.group color="white" class="rounded-md ring-1 ring-inset has-[select:disabled]:opacity-50">
                <x-kit::select.icon>
                    <iconify-icon icon="lucide:lock"></iconify-icon>
                </x-kit::select.icon>
                <select disabled aria-label="Disabled select with an icon">
                    <option>Disabled</option>
                </select>
            </x-kit::select.group>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Icon sizes" description="Icons scale with the size prop.">
        @foreach ($sizes as $size)
            <x-demo.item :label="$size">
                <x-kit::select.group :size="$size" color="white" class="rounded-md ring-1 ring-inset">
                    <x-kit::select.icon>
                        <iconify-icon icon="lucide:globe"></iconify-icon>
                    </x-kit::select.icon>
                    <select aria-label="{{ $size }} select with an icon">
                        <option>Option</option>
                        <option>Another option</option>
                    </select>
                </x-kit::select.group>
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Placeholder and groups" description="A disabled, selected first option acts as a placeholder; optgroup works as usual.">
        <x-kit::select color="white" required class="w-56 rounded-md ring-1 ring-inset invalid:text-gray-400"
            aria-label="Timezone">
            <option value="" disabled selected>Choose a timezone</option>
            <optgroup label="Europe">
                <option>Europe/Paris</option>
                <option>Europe/London</option>
                <option>Europe/Berlin</option>
            </optgroup>
            <optgroup label="America">
                <option>America/New_York</option>
                <option>America/Los_Angeles</option>
            </optgroup>
        </x-kit::select>
    </x-demo.section>

    <x-demo.section title="States">
        <x-demo.item label="disabled">
            <x-kit::select color="white" disabled class="rounded-md ring-1 ring-inset disabled:opacity-50"
                aria-label="Disabled select">
                <option>Disabled</option>
            </x-kit::select>
        </x-demo.item>

        <x-demo.item label="x-tooltip.raw">
            <x-kit::select color="white" x-tooltip.raw="Sort order of the list" class="rounded-md ring-1 ring-inset"
                aria-label="Sort">
                <option>Newest first</option>
                <option>Oldest first</option>
            </x-kit::select>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Shapes">
        <x-kit::select color="white" class="ring-1 ring-inset" aria-label="Square select">
            <option>rounded-none</option>
        </x-kit::select>
        <x-kit::select color="white" class="rounded-lg ring-1 ring-inset" aria-label="Rounded select">
            <option>rounded-lg</option>
        </x-kit::select>
        <x-kit::select color="gray" class="rounded-full" aria-label="Pill select">
            <option>rounded-full</option>
        </x-kit::select>
        <x-kit::select color="transparent" class="font-semibold hover:bg-gray-100 rounded-md" aria-label="Inline select">
            <option>transparent</option>
        </x-kit::select>
    </x-demo.section>

    <x-demo.section title="In context" description="Inline with an input, sharing the same size and color.">
        <x-kit::input color="white" class="w-80 rounded-md ring-1 ring-inset">
            <x-kit::select color="transparent" size="sm" class="rounded" aria-label="Country code">
                <option>🇫🇷 +33</option>
                <option>🇩🇪 +49</option>
                <option>🇬🇧 +44</option>
            </x-kit::select>
            <input type="tel" placeholder="6 12 34 56 78" aria-label="Phone number" />
        </x-kit::input>
    </x-demo.section>

</x-demo.page>
