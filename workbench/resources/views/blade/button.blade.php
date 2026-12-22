@php
    $solid = ['black', 'white', 'gray', 'sky', 'emerald', 'rose', 'purple', 'yellow', 'amber'];
    $light = ['gray', 'sky', 'emerald', 'rose', 'purple', 'yellow', 'amber'];
    $sizes = ['2xs', 'xs', 'sm', 'base', 'lg', 'xl'];
@endphp

<x-demo.page title="Button"
    description="Buttons, links, toggles and file pickers sharing one API. Radius and ring are left to you through utility classes."
    :tags="['x-kit::button', 'x-kit::button.copy', 'x-kit::button.loaders']">

    <x-demo.section title="Solid colors" description="The color prop sets background, text, ring, outline, border and hover colors.">
        @foreach ($solid as $color)
            <x-kit::button :color="$color" class="rounded-md ring-1 ring-inset">{{ $color }}</x-kit::button>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Light colors" description="Tinted variants, for secondary actions.">
        @foreach ($light as $color)
            <x-kit::button :color="$color" variant="light" class="rounded-md ring-1 ring-inset">{{ $color }}</x-kit::button>
        @endforeach
        <x-kit::button color="transparent" class="rounded-md hover:bg-gray-100">transparent</x-kit::button>
    </x-demo.section>

    <x-demo.section title="Elevated colors" description="Tactile depth variant with a lit top edge, tinted shadow, and press feedback.">
        @foreach ($solid as $color)
            <x-kit::button :color="$color" variant="elevated" class="rounded-md ring-1 ring-inset">{{ $color }}</x-kit::button>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Sizes" description="Controls padding, font size and icon size.">
        @foreach ($sizes as $size)
            <x-demo.item :label="$size">
                <x-kit::button :size="$size" color="white" class="rounded-md ring-1 ring-inset">
                    <x-slot:icon>
                        <iconify-icon icon="lucide:sparkles"></iconify-icon>
                    </x-slot:icon>
                    Button
                </x-kit::button>
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Shapes" description="Shape is pure utility classes: radius, ring and shadow.">
        <x-kit::button color="black">rounded-none</x-kit::button>
        <x-kit::button color="black" class="rounded">rounded</x-kit::button>
        <x-kit::button color="black" class="rounded-lg">rounded-lg</x-kit::button>
        <x-kit::button color="black" class="rounded-full">rounded-full</x-kit::button>
        <x-kit::button color="white" class="rounded-md ring-1 ring-inset">ring-1</x-kit::button>
        <x-kit::button color="white" class="rounded-md shadow-sm ring-1 ring-inset">shadow-sm</x-kit::button>
        <x-kit::button color="sky" class="rounded-md shadow-lg">colored shadow</x-kit::button>
    </x-demo.section>

    <x-demo.section title="Icons" description="Use the icon and icon-right slots. Icons are offset by default so the button keeps optical balance.">
        <x-demo.item label="icon">
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset">
                <x-slot:icon>
                    <iconify-icon icon="lucide:download"></iconify-icon>
                </x-slot:icon>
                Download
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="icon-right">
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset">
                Continue
                <x-slot:icon-right>
                    <iconify-icon icon="lucide:arrow-right"></iconify-icon>
                </x-slot:icon-right>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="both">
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset">
                <x-slot:icon>
                    <iconify-icon icon="lucide:globe"></iconify-icon>
                </x-slot:icon>
                English
                <x-slot:icon-right>
                    <iconify-icon icon="lucide:chevrons-up-down"></iconify-icon>
                </x-slot:icon-right>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="icon only">
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset" aria-label="Edit">
                <x-slot:icon>
                    <iconify-icon icon="lucide:pencil"></iconify-icon>
                </x-slot:icon>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="icon only, round">
            <x-kit::button color="black" class="rounded-full" aria-label="Add">
                <x-slot:icon>
                    <iconify-icon icon="lucide:plus"></iconify-icon>
                </x-slot:icon>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label=':offset="false"'>
            <x-kit::button color="white" :offset="false" class="gap-1 rounded-md ring-1 ring-inset">
                <x-slot:icon>
                    <iconify-icon icon="lucide:download"></iconify-icon>
                </x-slot:icon>
                Download
            </x-kit::button>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Badge" description="The badge prop renders an x-kit::badge on the icon, or on the label when there is no icon.">
        <x-demo.item label="dot">
            <x-kit::button color="white" class="rounded-full ring-1 ring-inset" :badge="1" aria-label="Notifications">
                <x-slot:icon>
                    <iconify-icon icon="lucide:bell"></iconify-icon>
                </x-slot:icon>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="count on icon">
            <x-kit::button color="white" size="lg" class="rounded-full ring-1 ring-inset" :badge="4" aria-label="Cart">
                <x-slot:icon>
                    <iconify-icon icon="lucide:shopping-bag"></iconify-icon>
                </x-slot:icon>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="count on label">
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset" :badge="12">
                <x-slot:content class="pr-2">Messages</x-slot:content>
            </x-kit::button>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Disabled" description="Native disabled attribute: dimmed, not clickable, not-allowed cursor.">
        <x-kit::button color="black" disabled class="rounded-md ring-1 ring-inset">black</x-kit::button>
        <x-kit::button color="white" disabled class="rounded-md ring-1 ring-inset">white</x-kit::button>
        <x-kit::button color="sky" disabled class="rounded-md ring-1 ring-inset">sky</x-kit::button>
        <x-kit::button color="rose" variant="light" disabled class="rounded-md ring-1 ring-inset">rose (light)</x-kit::button>
    </x-demo.section>

    <x-demo.section title="Loading"
        description="Add data-loading (or the el-loading class) to swap the content for a spinner while keeping the width. With wire:target, Livewire toggles it for you.">
        <x-demo.item label="data-loading">
            <x-kit::button color="black" class="rounded-md ring-1 ring-inset" data-loading>Save changes</x-kit::button>
        </x-demo.item>

        <x-demo.item label="custom loader slot">
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset" data-loading>
                Save changes
                <x-slot:loader>Saving…</x-slot:loader>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="x-kit::button.loaders">
            <x-kit::button color="sky" variant="light" class="w-64 rounded-md ring-1 ring-inset" data-loading>
                Generate report
                <x-slot:loader>
                    <x-kit::button.loaders :delay="2_000" :items="['Loading…', 'This may take a moment…', 'Just a little longer…']" />
                </x-slot:loader>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="click to toggle">
            <div x-data="{ loading: false }">
                <x-kit::button color="emerald" class="rounded-md ring-1 ring-inset"
                    x-on:click="loading = true; setTimeout(() => loading = false, 2000)"
                    x-bind:data-loading="loading" x-bind:aria-busy="loading">
                    <x-slot:icon>
                        <iconify-icon icon="lucide:send"></iconify-icon>
                    </x-slot:icon>
                    Send
                </x-kit::button>
            </div>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Links and tags" description="Render any element with tag. Links keep the exact same styles.">
        <x-demo.item label='tag="a"'>
            <x-kit::button tag="a" href="#links-and-tags" color="white" class="rounded-md ring-1 ring-inset">
                Read the docs
                <x-slot:icon-right>
                    <iconify-icon icon="lucide:arrow-up-right"></iconify-icon>
                </x-slot:icon-right>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label='download="invoice.txt"'>
            <x-kit::button tag="a" href="data:text/plain,Invoice" download="invoice.txt" color="white"
                class="rounded-md ring-1 ring-inset">
                <x-slot:icon>
                    <iconify-icon icon="lucide:file-down"></iconify-icon>
                </x-slot:icon>
                Invoice
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label='type="submit"'>
            <form x-on:submit.prevent>
                <x-kit::button type="submit" color="black" class="rounded-md ring-1 ring-inset">Submit</x-kit::button>
            </form>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Tooltip" description="Pass tooltip to get an Alpine tooltip on hover and focus.">
        <x-kit::button color="white" tooltip="Bold (⌘B)" class="rounded-md ring-1 ring-inset" aria-label="Bold">
            <x-slot:icon>
                <iconify-icon icon="lucide:bold"></iconify-icon>
            </x-slot:icon>
        </x-kit::button>
        <x-kit::button color="white" tooltip="Italic (⌘I)" class="rounded-md ring-1 ring-inset" aria-label="Italic">
            <x-slot:icon>
                <iconify-icon icon="lucide:italic"></iconify-icon>
            </x-slot:icon>
        </x-kit::button>
        <x-kit::button color="white" tooltip="Underline (⌘U)" class="rounded-md ring-1 ring-inset" aria-label="Underline">
            <x-slot:icon>
                <iconify-icon icon="lucide:underline"></iconify-icon>
            </x-slot:icon>
        </x-kit::button>
    </x-demo.section>

    <x-demo.section title="Toggle buttons"
        description="Put a checkbox or radio in the input slot: the button becomes a label and color-checked / variant-checked style the checked state (black by default).">
        <x-demo.item label="checkbox">
            <div class="flex gap-2">
                @foreach (['Bold', 'Italic', 'Underline'] as $option)
                    <x-kit::button color="white" class="rounded-md ring-1 ring-inset">
                        <x-slot:input>
                            <input type="checkbox" name="button-checkbox[]" value="{{ $option }}" @checked($loop->first) />
                        </x-slot:input>
                        {{ $option }}
                    </x-kit::button>
                @endforeach
            </div>
        </x-demo.item>

        <x-demo.item label="radio">
            <div class="flex gap-2">
                @foreach (['S', 'M', 'L', 'XL'] as $option)
                    <x-kit::button color="white" class="rounded-md ring-1 ring-inset">
                        <x-slot:input>
                            <input type="radio" name="button-radio" value="{{ $option }}" @checked($option === 'M') />
                        </x-slot:input>
                        {{ $option }}
                    </x-kit::button>
                @endforeach
            </div>
        </x-demo.item>

        <x-demo.item label="color-checked">
            <div class="flex flex-wrap gap-2">
                @foreach ([['sky', 'solid'], ['emerald', 'light'], ['rose', 'solid'], ['purple', 'light'], ['black', 'elevated'], ['sky', 'elevated']] as [$color, $variant])
                    <x-kit::button color="white" :color-checked="$color" :variant-checked="$variant" class="rounded-md ring-1 ring-inset">
                        <x-slot:input>
                            <input type="checkbox" name="button-color-checked[]" value="{{ $color }}-{{ $variant }}" checked />
                        </x-slot:input>
                        {{ $variant !== 'solid' ? $color . ' (' . $variant . ')' : $color }}
                    </x-kit::button>
                @endforeach
            </div>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Segmented control" description="Radio buttons on a tinted track.">
        <div class="flex rounded-lg bg-gray-100 p-1 *:rounded-md *:has-checked:shadow-sm">
            @foreach (['Day', 'Week', 'Month', 'Year'] as $period)
                <x-kit::button color="transparent" color-checked="white" class="not-has-checked:text-gray-500 hover:text-gray-900">
                    <x-slot:input>
                        <input type="radio" name="segment" value="{{ $period }}" @checked($period === 'Week') />
                    </x-slot:input>
                    {{ $period }}
                </x-kit::button>
            @endforeach
        </div>

        <div class="flex rounded-full bg-gray-100 p-1 *:rounded-full">
            @foreach (['lucide:list' => 'List', 'lucide:layout-grid' => 'Grid'] as $icon => $view)
                <x-kit::button color="transparent" color-checked="black" size="sm" aria-label="{{ $view }}">
                    <x-slot:input>
                        <input type="radio" name="segment-view" value="{{ $view }}" @checked($loop->first) />
                    </x-slot:input>
                    <x-slot:icon>
                        <iconify-icon icon="{{ $icon }}"></iconify-icon>
                    </x-slot:icon>
                </x-kit::button>
            @endforeach
        </div>
    </x-demo.section>

    <x-demo.section title="Button group" description="Attach buttons by collapsing borders and radius.">
        <div class="flex -space-x-px *:first:rounded-l-md *:last:rounded-r-md">
            <x-kit::button color="white" class="ring-1 ring-inset">Years</x-kit::button>
            <x-kit::button color="white" class="ring-1 ring-inset">Months</x-kit::button>
            <x-kit::button color="white" class="ring-1 ring-inset">Days</x-kit::button>
        </div>

        <div class="flex -space-x-px *:first:rounded-l-md *:last:rounded-r-md">
            <x-kit::button color="black">Merge pull request</x-kit::button>
            <x-kit::button color="black" class="border-l border-white/20" aria-label="More merge options">
                <x-slot:icon>
                    <iconify-icon icon="lucide:chevron-down"></iconify-icon>
                </x-slot:icon>
            </x-kit::button>
        </div>
    </x-demo.section>

    <x-demo.section title="File picker" description="A file input in the input slot turns the button into an upload trigger.">
        <x-kit::button color="white" class="rounded-md ring-1 ring-inset">
            <x-slot:input>
                <input type="file" name="upload" multiple />
            </x-slot:input>
            <x-slot:icon>
                <iconify-icon icon="lucide:upload"></iconify-icon>
            </x-slot:icon>
            Select files
        </x-kit::button>
    </x-demo.section>

    <x-demo.section title="Copy to clipboard"
        description="x-kit::button.copy copies its value, swaps to icon-checked and updates the tooltip for 2 seconds.">
        <x-kit::button.copy copy="composer require elegantly/blade-kit" tooltip="Copy" tooltip-checked="Copied!"
            color="white" class="rounded-md ring-1 ring-inset">
            <x-slot:icon>
                <iconify-icon icon="lucide:clipboard"></iconify-icon>
            </x-slot:icon>
            <x-slot:icon-checked>
                <iconify-icon icon="lucide:check"></iconify-icon>
            </x-slot:icon-checked>
            Copy install command
        </x-kit::button.copy>

        <x-kit::button.copy copy="sk_test_1234" tooltip="Copy key" tooltip-checked="Copied!" color="gray"
            size="sm" class="rounded-md ring-1 ring-inset" aria-label="Copy key">
            <x-slot:icon>
                <iconify-icon icon="lucide:clipboard"></iconify-icon>
            </x-slot:icon>
            <x-slot:icon-checked>
                <iconify-icon icon="lucide:check"></iconify-icon>
            </x-slot:icon-checked>
        </x-kit::button.copy>
    </x-demo.section>

    <x-demo.section title="Full width" description="Add w-full and justify-center to stretch.">
        <div class="flex w-full max-w-sm flex-col gap-2">
            <x-kit::button color="black" class="w-full justify-center rounded-md ring-1 ring-inset">Sign in</x-kit::button>
            <x-kit::button color="white" class="w-full justify-center rounded-md ring-1 ring-inset">
                <x-slot:icon>
                    <iconify-icon icon="logos:google-icon"></iconify-icon>
                </x-slot:icon>
                Continue with Google
            </x-kit::button>
        </div>
    </x-demo.section>

</x-demo.page>
