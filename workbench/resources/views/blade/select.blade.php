@php
    $sizes = ['2xs', 'xs', 'sm', 'base', 'lg', 'xl'];
@endphp

<x-demo.page title="Select" description="A native select with a custom chevron. Keyboard, mobile pickers and forms work out of the box."
    :tags="['x-kit::select']">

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
                            <x-kit::select :color="$color" :variant="$variant" @class(['w-full min-w-40 rounded-md', 'ring-1 ring-inset' => $color === 'white' && $variant !== 'elevated']) aria-label="{{ $color }} {{ $variant }} select">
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

        <x-demo.item label="tooltip">
            <x-kit::select color="white" tooltip="Sort order of the list" class="rounded-md ring-1 ring-inset"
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
        <x-kit::input color="white" class="w-80 items-center rounded-md ring-1 ring-inset">
            <input type="tel" placeholder="6 12 34 56 78" aria-label="Phone number" />
            <x-slot:start>
                <x-kit::select color="transparent" size="sm" class="ml-1 rounded" aria-label="Country code">
                    <option>🇫🇷 +33</option>
                    <option>🇩🇪 +49</option>
                    <option>🇬🇧 +44</option>
                </x-kit::select>
            </x-slot:start>
        </x-kit::input>
    </x-demo.section>

</x-demo.page>
