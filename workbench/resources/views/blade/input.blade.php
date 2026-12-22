@php
    $sizes = ['2xs', 'xs', 'sm', 'base', 'lg', 'xl'];
@endphp

<x-demo.page title="Input"
    description="x-kit::input.base is a bare styled input. x-kit::input is a group that wraps your own input with icons and start/end add-ons."
    :tags="['x-kit::input.base', 'x-kit::input', 'x-kit::input.icon']">

    <x-demo.section title="Base input" description="A single element. Every extra attribute lands on the input itself.">
        <x-kit::input.base color="white" class="w-64 rounded-md ring-1 ring-inset" placeholder="Your name"
            aria-label="Your name" />
    </x-demo.section>

    <x-demo.section title="Colors" description="Every color in every variant. The color also tints the placeholder and the icon. There is no light style for white, black, glass and transparent: they fall back to solid.">
        <x-demo.matrix :columns="$demoVariants">
            @foreach ($demoColors as $color)
                <x-demo.matrix-row :label="$color">
                    @foreach ($demoVariants as $variant)
                        <x-demo.matrix-cell :color="$color">
                            <x-kit::input :color="$color" :variant="$variant" @class(['w-full min-w-40 items-center rounded-md', 'ring-1 ring-inset' => $color === 'white' && $variant !== 'elevated'])>
                                <x-kit::input.icon>
                                    <iconify-icon icon="lucide:search"></iconify-icon>
                                </x-kit::input.icon>
                                <input type="text" placeholder="Placeholder" aria-label="{{ $color }} {{ $variant }} input" />
                            </x-kit::input>
                        </x-demo.matrix-cell>
                    @endforeach
                </x-demo.matrix-row>
            @endforeach
        </x-demo.matrix>
    </x-demo.section>

    <x-demo.section title="Sizes">
        @foreach ($sizes as $size)
            <x-demo.item :label="$size">
                <x-kit::input.base :size="$size" color="white" class="w-40 rounded-md ring-1 ring-inset"
                    placeholder="Placeholder" aria-label="{{ $size }} input" />
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Icons"
        description="Place x-kit::input.icon before or after the input; padding adjusts automatically. The icon and icon-right slots do the same.">
        <x-demo.item label="leading">
            <x-kit::input color="white" class="w-60 items-center rounded-md ring-1 ring-inset">
                <x-kit::input.icon>
                    <iconify-icon icon="lucide:mail"></iconify-icon>
                </x-kit::input.icon>
                <input type="email" placeholder="you@example.com" aria-label="Email" />
            </x-kit::input>
        </x-demo.item>

        <x-demo.item label="trailing">
            <x-kit::input color="white" class="w-60 items-center rounded-md ring-1 ring-inset">
                <input type="text" placeholder="Pick a date" aria-label="Date" />
                <x-kit::input.icon>
                    <iconify-icon icon="lucide:calendar"></iconify-icon>
                </x-kit::input.icon>
            </x-kit::input>
        </x-demo.item>

        <x-demo.item label="icon + icon-right slots">
            <x-kit::input color="white" class="w-60 items-center rounded-md ring-1 ring-inset">
                <x-slot:icon>
                    <iconify-icon icon="lucide:search"></iconify-icon>
                </x-slot:icon>
                <input type="search" placeholder="Search" aria-label="Search" />
                <x-slot:icon-right>
                    <iconify-icon icon="lucide:sliders-horizontal"></iconify-icon>
                </x-slot:icon-right>
            </x-kit::input>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Icon sizes" description="Icons scale with the size prop.">
        @foreach (['xs', 'sm', 'base', 'lg', 'xl'] as $size)
            <x-demo.item :label="$size">
                <x-kit::input :size="$size" color="white" class="w-44 items-center rounded-md ring-1 ring-inset">
                    <x-kit::input.icon>
                        <iconify-icon icon="lucide:search"></iconify-icon>
                    </x-kit::input.icon>
                    <input type="search" placeholder="Search" aria-label="{{ $size }} search" />
                </x-kit::input>
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Start and end add-ons" description="The start and end slots sit outside the text area: tags, buttons, units, shortcuts.">
        <x-demo.item label="start: tag">
            <x-kit::input color="white" class="w-60 items-center rounded-md ring-1 ring-inset">
                <x-slot:start>
                    <x-kit::tag size="sm" color="gray" class="ml-1 rounded">EUR</x-kit::tag>
                </x-slot:start>
                <input type="number" placeholder="0.00" aria-label="Amount" />
            </x-kit::input>
        </x-demo.item>

        <x-demo.item label="start: text">
            <x-kit::input color="white" class="w-64 items-center rounded-md ring-1 ring-inset">
                <x-slot:start>
                    <span class="border-r border-gray-200 py-2 pl-3 pr-2 text-gray-500">https://</span>
                </x-slot:start>
                <input type="text" placeholder="example.com" aria-label="Website" />
            </x-kit::input>
        </x-demo.item>

        <x-demo.item label="end: button">
            <x-kit::input color="white" class="w-72 items-center rounded-md ring-1 ring-inset">
                <x-kit::input.icon>
                    <iconify-icon icon="lucide:sparkle"></iconify-icon>
                </x-kit::input.icon>
                <input type="text" placeholder="Ask anything" aria-label="Prompt" />
                <x-slot:end>
                    <x-kit::button size="sm" color="black" class="mr-1 rounded">
                        Ask
                        <x-slot:icon-right>
                            <iconify-icon icon="lucide:arrow-right"></iconify-icon>
                        </x-slot:icon-right>
                    </x-kit::button>
                </x-slot:end>
            </x-kit::input>
        </x-demo.item>

        <x-demo.item label="end: shortcut">
            <x-kit::input color="gray" class="w-60 items-center rounded-md">
                <x-kit::input.icon>
                    <iconify-icon icon="lucide:search"></iconify-icon>
                </x-kit::input.icon>
                <input type="search" placeholder="Search docs" aria-label="Search docs" />
                <x-slot:end>
                    <x-kit::tag color="white" class="mr-2 rounded font-mono ring-1 ring-inset">⌘K</x-kit::tag>
                </x-slot:end>
            </x-kit::input>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Password" description="Combine an end button with a little Alpine to toggle visibility.">
        <x-kit::input color="white" class="w-64 items-center rounded-md ring-1 ring-inset" x-data="{ visible: false }">
            <x-kit::input.icon>
                <iconify-icon icon="lucide:lock"></iconify-icon>
            </x-kit::input.icon>
            <input x-bind:type="visible ? 'text' : 'password'" type="password" value="hunter2" aria-label="Password" />
            <x-slot:end>
                <x-kit::button size="sm" color="transparent" class="mr-1 rounded text-gray-500 hover:text-gray-900"
                    x-on:click="visible = !visible" x-bind:aria-label="visible ? 'Hide password' : 'Show password'">
                    <x-slot:icon>
                        <iconify-icon icon="lucide:eye" x-show="!visible"></iconify-icon>
                        <iconify-icon icon="lucide:eye-off" x-show="visible" x-cloak></iconify-icon>
                    </x-slot:icon>
                </x-kit::button>
            </x-slot:end>
        </x-kit::input>
    </x-demo.section>

    <x-demo.section title="States">
        <x-demo.item label="focus (click me)">
            <x-kit::input.base color="white" class="w-48 rounded-md ring-1 ring-inset" placeholder="Focus me"
                aria-label="Focus example" />
        </x-demo.item>

        <x-demo.item label="disabled">
            <x-kit::input.base color="white" disabled class="w-48 rounded-md ring-1 ring-inset disabled:opacity-50"
                value="Disabled" aria-label="Disabled" />
        </x-demo.item>

        <x-demo.item label="readonly">
            <x-kit::input.base color="gray" readonly class="w-48 rounded-md" value="Read only"
                aria-label="Read only" />
        </x-demo.item>

        <x-demo.item label="invalid">
            <x-kit::input.base color="white" aria-invalid="true"
                class="w-48 rounded-md ring-1 ring-inset ring-rose-500 outline-rose-500" value="not-an-email"
                aria-label="Invalid" />
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Shapes">
        <x-kit::input.base color="white" class="w-48 ring-1 ring-inset" placeholder="rounded-none" aria-label="Square" />
        <x-kit::input.base color="white" class="w-48 rounded-lg ring-1 ring-inset" placeholder="rounded-lg"
            aria-label="Rounded" />
        <x-kit::input color="gray" class="w-56 items-center rounded-full">
            <x-kit::input.icon>
                <iconify-icon icon="lucide:search"></iconify-icon>
            </x-kit::input.icon>
            <input type="search" placeholder="rounded-full" aria-label="Pill search" />
        </x-kit::input>
        <x-kit::input.base color="white" class="w-48 border-b-2 focus:border-black" placeholder="underline"
            aria-label="Underline" />
    </x-demo.section>

</x-demo.page>
