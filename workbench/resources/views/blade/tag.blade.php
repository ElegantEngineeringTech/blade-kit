@php
    $sizes = ['2xs', 'xs', 'sm', 'base', 'lg', 'xl'];
@endphp

<x-demo.page title="Tag"
    description="A compact label for statuses, categories and filters, with optional icons and a trailing button. Size 2xs by default."
    :tags="['x-kit::tag', 'x-kit::tag.base']">

    <x-demo.section title="Colors" description="Every color in every variant. There is no light style for white, black, glass and transparent: they fall back to solid.">
        <x-demo.matrix :columns="$demoVariants">
            @foreach ($demoColors as $color)
                <x-demo.matrix-row :label="$color">
                    @foreach ($demoVariants as $variant)
                        <x-demo.matrix-cell :color="$color">
                            <x-kit::tag :color="$color" :variant="$variant" @class(['rounded-md', 'ring-1 ring-inset' => $color === 'white' && $variant !== 'elevated'])>
                                <x-slot:icon>
                                    <iconify-icon icon="lucide:tag"></iconify-icon>
                                </x-slot:icon>
                                Tag
                            </x-kit::tag>
                        </x-demo.matrix-cell>
                    @endforeach
                </x-demo.matrix-row>
            @endforeach
        </x-demo.matrix>
    </x-demo.section>

    <x-demo.section title="Sizes">
        @foreach ($sizes as $size)
            <x-demo.item :label="$size">
                <x-kit::tag :size="$size" color="sky" variant="light" class="rounded-md">
                    <x-slot:icon>
                        <iconify-icon icon="lucide:tag"></iconify-icon>
                    </x-slot:icon>
                    Tag
                </x-kit::tag>
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Shapes">
        <x-kit::tag color="gray">rounded-none</x-kit::tag>
        <x-kit::tag color="gray" class="rounded">rounded</x-kit::tag>
        <x-kit::tag color="gray" class="rounded-md">rounded-md</x-kit::tag>
        <x-kit::tag color="gray" class="rounded-full">rounded-full</x-kit::tag>
        <x-kit::tag color="white" class="rounded-full ring-1 ring-inset">ring-1</x-kit::tag>
    </x-demo.section>

    <x-demo.section title="Icons" description="icon and icon-right slots. unoffset removes the negative margin around icons.">
        <x-demo.item label="icon">
            <x-kit::tag color="emerald" variant="light" class="rounded-full">
                <x-slot:icon>
                    <iconify-icon icon="lucide:circle-check"></iconify-icon>
                </x-slot:icon>
                Paid
            </x-kit::tag>
        </x-demo.item>

        <x-demo.item label="icon-right">
            <x-kit::tag color="white" class="rounded-full ring-1 ring-inset">
                Sort
                <x-slot:icon-right>
                    <iconify-icon icon="lucide:arrow-up-down"></iconify-icon>
                </x-slot:icon-right>
            </x-kit::tag>
        </x-demo.item>

        <x-demo.item label="status dot">
            <x-kit::tag color="white" class="rounded-full ring-1 ring-inset">
                <x-slot:icon class="flex items-center justify-center">
                    <span class="size-2 rounded-full bg-emerald-500"></span>
                </x-slot:icon>
                Online
            </x-kit::tag>
        </x-demo.item>

        <x-demo.item label="unoffset">
            <x-kit::tag color="emerald" variant="light" unoffset class="rounded-full">
                <x-slot:icon>
                    <iconify-icon icon="lucide:circle-check"></iconify-icon>
                </x-slot:icon>
                Paid
            </x-kit::tag>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Removable" description="The button slot sits flush against the edge, ideal for a remove action.">
        <div class="flex flex-wrap gap-2" x-data="{ tags: ['design', 'laravel', 'alpine', 'tailwind'] }">
            <template x-for="tag in tags" x-bind:key="tag">
                <x-kit::tag color="white" size="xs" class="rounded-full ring-1 ring-inset">
                    <span x-text="tag"></span>
                    <x-slot:button>
                        <x-kit::button color="transparent" size="xs" class="rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-900"
                            x-on:click="tags = tags.filter((t) => t !== tag)" x-bind:aria-label="'Remove ' + tag">
                            <x-slot:icon>
                                <iconify-icon icon="lucide:x"></iconify-icon>
                            </x-slot:icon>
                        </x-kit::button>
                    </x-slot:button>
                </x-kit::tag>
            </template>
            <x-kit::button x-show="!tags.length" x-cloak size="xs" color="white" class="rounded-full ring-1 ring-inset"
                x-on:click="tags = ['design', 'laravel', 'alpine', 'tailwind']">
                Reset
            </x-kit::button>
        </div>
    </x-demo.section>

    <x-demo.section title="Truncate" description="truncate lets a long label shrink with an ellipsis inside a constrained width.">
        <div class="flex w-48 gap-2 rounded-md border border-dashed border-gray-300 p-2">
            <x-kit::tag color="purple" variant="light" truncate class="min-w-0 rounded-md">
                <x-slot:icon>
                    <iconify-icon icon="lucide:file"></iconify-icon>
                </x-slot:icon>
                quarterly-report-final-v3.pdf
            </x-kit::tag>
        </div>
    </x-demo.section>

    <x-demo.section title="Links and tooltip" description="tag renders any element; tooltip adds a hover tooltip.">
        <x-kit::tag tag="a" href="#links-and-tooltip" color="sky" variant="light" class="rounded-md hover:underline">
            #laravel
        </x-kit::tag>
        <x-kit::tag color="amber" variant="light" tooltip="Waiting for review since 2 days" class="rounded-md">
            <x-slot:icon>
                <iconify-icon icon="lucide:clock"></iconify-icon>
            </x-slot:icon>
            Pending
        </x-kit::tag>
    </x-demo.section>

    <x-demo.section title="Filter chips" description="Tags with a checkbox inside make toggleable filters.">
        @foreach (['Remote', 'Full-time', 'Part-time', 'Internship'] as $filter)
            <x-kit::tag tag="label" color="white" size="sm"
                class="cursor-pointer rounded-full ring-1 ring-inset has-checked:bg-black has-checked:text-white has-checked:ring-black">
                <input type="checkbox" class="sr-only" name="tag-filters[]" value="{{ $filter }}" @checked($loop->first) />
                {{ $filter }}
            </x-kit::tag>
        @endforeach
    </x-demo.section>

</x-demo.page>
