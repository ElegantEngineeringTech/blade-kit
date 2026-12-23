@php
    $checkedColors = array_diff($demoColors, ['glass', 'transparent']);
    $sizes = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'];
@endphp

<x-demo.page title="Button"
    description="Buttons, links, toggles and file pickers sharing one API. Radius and ring are left to you through utility classes, except on white and elevated, which have their own ring."
    :tags="[
        'x-kit::button',
        'x-kit::button.icon',
        'x-kit::button.content',
        'x-kit::button.badge',
        'x-kit::button.loader',
        'x-kit::button.loaders',
        'x-kit::button.copy',
        'x-kit::button.copy.icon',
    ]">

    <x-demo.section title="Colors"
        description="Every color in every variant. There is no light style for white, black, glass and transparent: they fall back to solid.">
        <x-demo.matrix :columns="$demoVariants">
            @foreach ($demoColors as $color)
                <x-demo.matrix-row :label="$color">
                    @foreach ($demoVariants as $variant)
                        <x-demo.matrix-cell :color="$color">
                            <x-kit::button :color="$color" :variant="$variant" class="rounded-md">
                                <x-kit::button.content>Button</x-kit::button.content>
                            </x-kit::button>
                        </x-demo.matrix-cell>
                    @endforeach
                </x-demo.matrix-row>
            @endforeach
        </x-demo.matrix>
    </x-demo.section>

    <x-demo.section title="Sizes" description="Controls padding, font size and icon size.">
        @foreach ($sizes as $size)
            <x-demo.item :label="$size">
                <x-kit::button :size="$size" color="white" class="rounded-md ring-1 ring-inset">
                    <x-kit::button.icon>
                        <iconify-icon icon="lucide:sparkles"></iconify-icon>
                    </x-kit::button.icon>
                    <x-kit::button.content>Button</x-kit::button.content>
                </x-kit::button>
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Shapes" description="Shape is pure utility classes: radius, ring and shadow.">
        <x-kit::button color="black">
            <x-kit::button.content>rounded-none</x-kit::button.content>
        </x-kit::button>
        <x-kit::button color="black" class="rounded">
            <x-kit::button.content>rounded</x-kit::button.content>
        </x-kit::button>
        <x-kit::button color="black" class="rounded-lg">
            <x-kit::button.content>rounded-lg</x-kit::button.content>
        </x-kit::button>
        <x-kit::button color="black" class="rounded-full">
            <x-kit::button.content>rounded-full</x-kit::button.content>
        </x-kit::button>
        <x-kit::button color="white" class="rounded-md ring-1 ring-inset">
            <x-kit::button.content>ring-1</x-kit::button.content>
        </x-kit::button>
        <x-kit::button color="white" class="rounded-md shadow-sm ring-1 ring-inset">
            <x-kit::button.content>shadow-sm</x-kit::button.content>
        </x-kit::button>
        <x-kit::button color="sky" class="rounded-md shadow-lg">
            <x-kit::button.content>colored shadow</x-kit::button.content>
        </x-kit::button>
    </x-demo.section>

    <x-demo.section title="Composition"
        description="Compose button.icon, button.content and tags in any order: the button handles the spacing. With only an icon, it is square.">
        <x-demo.item label="icon + content">
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset">
                <x-kit::button.icon>
                    <iconify-icon icon="lucide:download"></iconify-icon>
                </x-kit::button.icon>
                <x-kit::button.content>Download</x-kit::button.content>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="content + icon">
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset">
                <x-kit::button.content>Continue</x-kit::button.content>
                <x-kit::button.icon>
                    <iconify-icon icon="lucide:arrow-right"></iconify-icon>
                </x-kit::button.icon>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="icon + content + icon">
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset">
                <x-kit::button.icon>
                    <iconify-icon icon="lucide:globe"></iconify-icon>
                </x-kit::button.icon>
                <x-kit::button.content>English</x-kit::button.content>
                <x-kit::button.icon>
                    <iconify-icon icon="lucide:chevrons-up-down"></iconify-icon>
                </x-kit::button.icon>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="icon only">
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset" aria-label="Edit">
                <x-kit::button.icon>
                    <iconify-icon icon="lucide:pencil"></iconify-icon>
                </x-kit::button.icon>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="icon only, round">
            <x-kit::button color="black" class="rounded-full" aria-label="Add">
                <x-kit::button.icon>
                    <iconify-icon icon="lucide:plus"></iconify-icon>
                </x-kit::button.icon>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="icon + content + tag">
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset">
                <x-kit::button.icon>
                    <iconify-icon icon="lucide:inbox"></iconify-icon>
                </x-kit::button.icon>
                <x-kit::button.content>Inbox</x-kit::button.content>
                <x-kit::tag color="sky" variant="light" class="rounded-md">
                    <x-kit::tag.content>12</x-kit::tag.content>
                </x-kit::tag>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label='content class="truncate"'>
            <x-kit::button color="white" class="w-44 rounded-md ring-1 ring-inset">
                <x-kit::button.icon>
                    <iconify-icon icon="lucide:file"></iconify-icon>
                </x-kit::button.icon>
                <x-kit::button.content class="truncate">quarterly-report-2026.pdf</x-kit::button.content>
                <x-kit::button.icon>
                    <iconify-icon icon="lucide:x"></iconify-icon>
                </x-kit::button.icon>
            </x-kit::button>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Badge"
        description="Put button.badge in the icon to pin it there, or in the button to pin it to the corner. It is hidden when the count is 0.">
        <x-demo.item label="dot">
            <x-kit::button color="white" class="rounded-full ring-1 ring-inset" aria-label="Notifications">
                <x-kit::button.icon>
                    <iconify-icon icon="lucide:bell"></iconify-icon>
                    <x-kit::button.badge :count="1" />
                </x-kit::button.icon>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="count on icon">
            <x-kit::button color="white" size="lg" class="rounded-full ring-1 ring-inset" aria-label="Cart">
                <x-kit::button.icon>
                    <iconify-icon icon="lucide:shopping-bag"></iconify-icon>
                    <x-kit::button.badge :count="4" />
                </x-kit::button.icon>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="count on the corner">
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset">
                <x-kit::button.content>Messages</x-kit::button.content>
                <x-kit::button.badge :count="12" />
            </x-kit::button>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Disabled"
        description="Native disabled attribute: dimmed, not clickable, not-allowed cursor.">
        <x-kit::button color="black" disabled class="rounded-md">
            <x-kit::button.content>black</x-kit::button.content>
        </x-kit::button>
        <x-kit::button color="white" disabled class="rounded-md ring-1 ring-inset">
            <x-kit::button.content>white</x-kit::button.content>
        </x-kit::button>
        <x-kit::button color="sky" disabled class="rounded-md">
            <x-kit::button.content>sky</x-kit::button.content>
        </x-kit::button>
        <x-kit::button color="rose" variant="light" disabled class="rounded-md">
            <x-kit::button.content>rose (light)</x-kit::button.content>
        </x-kit::button>
    </x-demo.section>

    <x-demo.section title="Loading"
        description="Add data-loading (or the el-loading class) to swap the content for a spinner while keeping the width. With wire:target, Livewire toggles it for you.">
        <x-demo.item label="data-loading">
            <x-kit::button color="black" class="rounded-md" data-loading>
                <x-kit::button.content>Save changes</x-kit::button.content>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="x-kit::button.loader">
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset" data-loading>
                <x-kit::button.content>Save changes</x-kit::button.content>
                <x-kit::button.loader>Saving…</x-kit::button.loader>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="x-kit::button.loaders">
            <x-kit::button color="sky" variant="light" class="w-64 rounded-md" data-loading>
                <x-kit::button.content>Generate report</x-kit::button.content>
                <x-kit::button.loader>
                    <x-kit::button.loaders :delay="2_000" :items="['Loading…', 'This may take a moment…', 'Just a little longer…']" />
                </x-kit::button.loader>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="click to toggle">
            <div x-data="{ loading: false }">
                <x-kit::button color="emerald" class="rounded-md"
                    x-on:click="loading = true; setTimeout(() => loading = false, 2000)" x-bind:data-loading="loading"
                    x-bind:aria-busy="loading">
                    <x-kit::button.icon>
                        <iconify-icon icon="lucide:send"></iconify-icon>
                    </x-kit::button.icon>
                    <x-kit::button.content>Send</x-kit::button.content>
                </x-kit::button>
            </div>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Links and tags"
        description="Render any element with tag. Links keep the exact same styles.">
        <x-demo.item label='tag="a"'>
            <x-kit::button tag="a" href="#links-and-tags" color="white"
                class="rounded-md ring-1 ring-inset">
                <x-kit::button.content>Read the docs</x-kit::button.content>
                <x-kit::button.icon>
                    <iconify-icon icon="lucide:arrow-up-right"></iconify-icon>
                </x-kit::button.icon>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label='download="invoice.txt"'>
            <x-kit::button tag="a" href="data:text/plain,Invoice" download="invoice.txt" color="white"
                class="rounded-md ring-1 ring-inset">
                <x-kit::button.icon>
                    <iconify-icon icon="lucide:file-down"></iconify-icon>
                </x-kit::button.icon>
                <x-kit::button.content>Invoice</x-kit::button.content>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label='type="submit"'>
            <form x-on:submit.prevent>
                <x-kit::button type="submit" color="black" class="rounded-md">
                    <x-kit::button.content>Submit</x-kit::button.content>
                </x-kit::button>
            </form>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Tooltip" description="Add x-tooltip.raw to get an Alpine tooltip on hover and focus.">
        <x-kit::button color="white" x-tooltip.raw="Bold (⌘B)" class="rounded-md ring-1 ring-inset" aria-label="Bold">
            <x-kit::button.icon>
                <iconify-icon icon="lucide:bold"></iconify-icon>
            </x-kit::button.icon>
        </x-kit::button>
        <x-kit::button color="white" x-tooltip.raw="Italic (⌘I)" class="rounded-md ring-1 ring-inset"
            aria-label="Italic">
            <x-kit::button.icon>
                <iconify-icon icon="lucide:italic"></iconify-icon>
            </x-kit::button.icon>
        </x-kit::button>
        <x-kit::button color="white" x-tooltip.raw="Underline (⌘U)" class="rounded-md ring-1 ring-inset"
            aria-label="Underline">
            <x-kit::button.icon>
                <iconify-icon icon="lucide:underline"></iconify-icon>
            </x-kit::button.icon>
        </x-kit::button>
    </x-demo.section>

    <x-demo.section title="Toggle buttons"
        description='Use tag="label" and put a checkbox or radio inside: color-checked / variant-checked style the checked state (black by default).'>
        <x-demo.item label="checkbox">
            <div class="flex gap-2">
                @foreach (['Bold', 'Italic', 'Underline'] as $option)
                    <x-kit::button tag="label" color="white" class="rounded-md ring-1 ring-inset">
                        <input type="checkbox" name="button-checkbox[]" value="{{ $option }}"
                            @checked($loop->first) />
                        <x-kit::button.content>{{ $option }}</x-kit::button.content>
                    </x-kit::button>
                @endforeach
            </div>
        </x-demo.item>

        <x-demo.item label="radio">
            <div class="flex gap-2">
                @foreach (['S', 'M', 'L', 'XL'] as $option)
                    <x-kit::button tag="label" color="white" class="rounded-md ring-1 ring-inset">
                        <input type="radio" name="button-radio" value="{{ $option }}"
                            @checked($option === 'M') />
                        <x-kit::button.content>{{ $option }}</x-kit::button.content>
                    </x-kit::button>
                @endforeach
            </div>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Checked colors"
        description="Every color-checked in every variant-checked. Click to compare with the unchecked state. There is no light style for white and black: they fall back to solid.">
        <x-demo.matrix :columns="$demoVariants">
            @foreach ($checkedColors as $color)
                <x-demo.matrix-row :label="$color">
                    @foreach ($demoVariants as $variant)
                        <x-demo.matrix-cell :color="$color">
                            <x-kit::button tag="label" color="white" :color-checked="$color" :variant-checked="$variant"
                                class="rounded-md">
                                <input type="checkbox" name="button-color-checked[]"
                                    value="{{ $color }}-{{ $variant }}" checked />
                                <x-kit::button.content>Button</x-kit::button.content>
                            </x-kit::button>
                        </x-demo.matrix-cell>
                    @endforeach
                </x-demo.matrix-row>
            @endforeach
        </x-demo.matrix>
    </x-demo.section>

    <x-demo.section title="Segmented control" description="Radio buttons on a tinted track.">
        <div class="*:has-checked:shadow-sm flex rounded-lg bg-gray-100 p-1 *:rounded-md">
            @foreach (['Day', 'Week', 'Month', 'Year'] as $period)
                <x-kit::button tag="label" color="transparent" color-checked="white"
                    class="not-has-checked:text-gray-500 hover:text-gray-900">
                    <input type="radio" name="segment" value="{{ $period }}" @checked($period === 'Week') />
                    <x-kit::button.content>{{ $period }}</x-kit::button.content>
                </x-kit::button>
            @endforeach
        </div>

        <div class="flex rounded-full bg-gray-100 p-1 *:rounded-full">
            @foreach (['lucide:list' => 'List', 'lucide:layout-grid' => 'Grid'] as $icon => $view)
                <x-kit::button tag="label" color="transparent" color-checked="black" size="sm"
                    aria-label="{{ $view }}">
                    <input type="radio" name="segment-view" value="{{ $view }}"
                        @checked($loop->first) />
                    <x-kit::button.icon>
                        <iconify-icon icon="{{ $icon }}"></iconify-icon>
                    </x-kit::button.icon>
                </x-kit::button>
            @endforeach
        </div>
    </x-demo.section>

    <x-demo.section title="Button group" description="Attach buttons by collapsing borders and radius.">
        <div class="flex -space-x-px *:first:rounded-l-md *:last:rounded-r-md">
            <x-kit::button color="white" class="ring-1 ring-inset">
                <x-kit::button.content>Years</x-kit::button.content>
            </x-kit::button>
            <x-kit::button color="white" class="ring-1 ring-inset">
                <x-kit::button.content>Months</x-kit::button.content>
            </x-kit::button>
            <x-kit::button color="white" class="ring-1 ring-inset">
                <x-kit::button.content>Days</x-kit::button.content>
            </x-kit::button>
        </div>

        <div class="flex -space-x-px *:first:rounded-l-md *:last:rounded-r-md">
            <x-kit::button color="black">
                <x-kit::button.content>Merge pull request</x-kit::button.content>
            </x-kit::button>
            <x-kit::button color="black" class="border-l border-white/20" aria-label="More merge options">
                <x-kit::button.icon>
                    <iconify-icon icon="lucide:chevron-down"></iconify-icon>
                </x-kit::button.icon>
            </x-kit::button>
        </div>
    </x-demo.section>

    <x-demo.section title="File picker"
        description='With tag="label", a file input inside turns the button into an upload trigger.'>
        <x-kit::button tag="label" color="white" class="rounded-md ring-1 ring-inset">
            <input type="file" name="upload" multiple />
            <x-kit::button.icon>
                <iconify-icon icon="lucide:upload"></iconify-icon>
            </x-kit::button.icon>
            <x-kit::button.content>Select files</x-kit::button.content>
        </x-kit::button>
    </x-demo.section>

    <x-demo.section title="Copy to clipboard"
        description="x-kit::button.copy copies its value and sets the Alpine variable copied for 2 seconds. Use it to swap the tooltip. Put two icons in x-kit::button.copy.icon to swap them with an animation.">
        <x-kit::button.copy copy="composer require elegantly/blade-kit"
            x-tooltip="{ content: copied ? 'Copied!' : 'Copy', hideOnClick: false }"
            color="white" class="rounded-md ring-1 ring-inset">
            <x-kit::button.copy.icon>
                <iconify-icon icon="lucide:clipboard"></iconify-icon>
                <iconify-icon icon="lucide:check"></iconify-icon>
            </x-kit::button.copy.icon>
            <x-kit::button.content>Copy install command</x-kit::button.content>
        </x-kit::button.copy>

        <x-kit::button.copy copy="sk_test_1234"
            x-tooltip="{ content: copied ? 'Copied!' : 'Copy key', hideOnClick: false }"
            color="gray" size="sm" class="rounded-md" aria-label="Copy key">
            <x-kit::button.copy.icon>
                <iconify-icon icon="lucide:clipboard"></iconify-icon>
                <iconify-icon icon="lucide:check"></iconify-icon>
            </x-kit::button.copy.icon>
        </x-kit::button.copy>
    </x-demo.section>

    <x-demo.section title="Full width"
        description="Add w-full to stretch, then justify-center to center the content or ml-auto on the icon to push it to the right.">
        <div class="flex w-full max-w-sm flex-col gap-2">
            <x-kit::button color="black" class="w-full justify-center rounded-md">
                <x-kit::button.content>Sign in</x-kit::button.content>
            </x-kit::button>
            <x-kit::button color="white" class="w-full justify-center rounded-md ring-1 ring-inset">
                <x-kit::button.icon>
                    <iconify-icon icon="logos:google-icon"></iconify-icon>
                </x-kit::button.icon>
                <x-kit::button.content>Continue with Google</x-kit::button.content>
            </x-kit::button>
            <x-kit::button color="white" class="w-full rounded-md ring-1 ring-inset">
                <x-kit::button.content>View all orders</x-kit::button.content>
                <x-kit::button.icon class="ml-auto">
                    <iconify-icon icon="lucide:arrow-right"></iconify-icon>
                </x-kit::button.icon>
            </x-kit::button>
        </div>
    </x-demo.section>

</x-demo.page>
