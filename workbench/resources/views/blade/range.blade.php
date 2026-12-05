<x-demo.page title="Range"
    description="A native range input. Wrap it in x-kit::range.container to add a filled track, ticks and a value tooltip, all driven by Alpine."
    :tags="['x-kit::range', 'x-kit::range.container', 'x-kit::range.progress', 'x-kit::range.ticks', 'x-kit::range.tooltip.container', 'x-kit::range.tooltip']">

    <x-demo.section title="Basic" description="Just the input. Its radius comes from the class you give it.">
        <x-kit::range min="0" max="100" value="30" class="w-64 rounded-full" aria-label="Basic range" />
    </x-demo.section>

    <x-demo.section title="Progress" description='x-kit::range.progress fills the track up to the thumb. The input needs x-ref="input" and x-model="value".'>
        <x-kit::range.container class="w-64 rounded-full">
            <x-kit::range min="0" max="100" value="60" class="w-full" x-model="value" x-ref="input"
                aria-label="Range with progress" />
            <x-kit::range.progress />
        </x-kit::range.container>
    </x-demo.section>

    <x-demo.section title="Ticks" description="One tick per step. Pad the ticks by half the thumb width so they line up.">
        <x-kit::range.container class="w-64 rounded-full">
            <x-kit::range min="0" max="10" step="1" value="4" class="mb-1 w-full" x-model="value" x-ref="input"
                aria-label="Range with ticks" />
            <x-kit::range.ticks class="px-2.5" />
            <x-kit::range.progress />
        </x-kit::range.container>
    </x-demo.section>

    <x-demo.section title="Tooltip" description="Shows the current value above the thumb." class="pt-14">
        <x-kit::range.container class="w-64 rounded-full">
            <x-kit::range min="0" max="100" step="5" value="25" class="w-full" x-model="value" x-ref="input"
                aria-label="Range with tooltip" />
            <x-kit::range.tooltip.container>
                <x-kit::range.tooltip class="rounded" />
            </x-kit::range.tooltip.container>
            <x-kit::range.progress />
        </x-kit::range.container>
    </x-demo.section>

    <x-demo.section title="Custom tooltip" description="Put your own content in x-kit::range.tooltip. It stays inside the track, however wide it gets." class="pt-14">
        <x-kit::range.container class="w-64 rounded-full">
            <x-kit::range min="0" max="2000" step="50" value="250" class="w-full" x-model="value" x-ref="input"
                aria-label="Budget" />
            <x-kit::range.tooltip.container>
                <x-kit::range.tooltip class="rounded whitespace-nowrap">
                    <span x-text="'$' + Number(value).toLocaleString('en-US') + ' / month'"></span>
                </x-kit::range.tooltip>
            </x-kit::range.tooltip.container>
            <x-kit::range.progress />
        </x-kit::range.container>
    </x-demo.section>

    <x-demo.section title="Negative values" description="min, max and step can be any integer." class="pt-14">
        <x-kit::range.container class="w-64 rounded-full">
            <x-kit::range min="-50" max="50" step="10" value="0" class="mb-1 w-full" x-model="value" x-ref="input"
                aria-label="Balance" />
            <x-kit::range.ticks class="px-2.5" />
            <x-kit::range.tooltip.container>
                <x-kit::range.tooltip class="rounded" />
            </x-kit::range.tooltip.container>
            <x-kit::range.progress />
        </x-kit::range.container>
    </x-demo.section>

    <x-demo.section title="Colors" description="Set color on the container to tint the thumb, progress and tooltip." class="pt-14">
        <div class="flex flex-wrap gap-12">
        @foreach (['black', 'emerald', 'rose'] as $color)
            <x-demo.item :label="$color">
                <x-kit::range.container :color="$color" class="w-48 rounded-full">
                    <x-kit::range min="0" max="100" step="10" :value="30 + $loop->index * 20" class="mb-1 w-full"
                        x-model="value" x-ref="input" aria-label="{{ $color }} range" />
                    <x-kit::range.ticks class="px-2.5" />
                    <x-kit::range.tooltip.container>
                        <x-kit::range.tooltip class="rounded" />
                    </x-kit::range.tooltip.container>
                    <x-kit::range.progress />
                </x-kit::range.container>
            </x-demo.item>
        @endforeach
        </div>
    </x-demo.section>

    <x-demo.section title="Shapes" description="The track and progress inherit the container radius.">
        <div class="flex flex-wrap gap-12">
        @foreach (['rounded-none' => '', 'rounded-full' => 'rounded-full'] as $label => $class)
            <x-demo.item :label="$label">
                <x-kit::range.container :class="'w-48 ' . $class">
                    <x-kit::range min="0" max="100" value="50" class="w-full" x-model="value" x-ref="input"
                        aria-label="{{ $label }} range" />
                    <x-kit::range.progress />
                </x-kit::range.container>
            </x-demo.item>
        @endforeach
        </div>
    </x-demo.section>

    <x-demo.section title="Bound to a value" description="The container is x-modelable, so x-model on it syncs with outer state.">
        <div class="flex w-full max-w-sm items-center gap-4" x-data="{ volume: 40 }">
            <iconify-icon icon="heroicons:speaker-wave" class="text-xl text-gray-500"></iconify-icon>
            <x-kit::range.container class="grow rounded-full" x-model="volume">
                <x-kit::range min="0" max="100" value="40" class="w-full" x-model="value" x-ref="input"
                    aria-label="Volume" />
                <x-kit::range.progress />
            </x-kit::range.container>
            <span class="w-10 text-right font-mono text-sm tabular-nums" x-text="volume + '%'"></span>
        </div>
    </x-demo.section>

    <x-demo.section title="Disabled" description="Native disabled. Add your own dimming.">
        <x-kit::range.container class="w-64 rounded-full opacity-50">
            <x-kit::range min="0" max="100" value="70" disabled class="w-full" x-model="value" x-ref="input"
                aria-label="Disabled range" />
            <x-kit::range.progress />
        </x-kit::range.container>
    </x-demo.section>

</x-demo.page>
