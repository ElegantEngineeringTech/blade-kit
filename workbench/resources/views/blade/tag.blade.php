@php
    $sizes = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'];
@endphp

<x-demo.page title="Tag"
    description="A compact label for statuses, categories and filters, composed like a button. Size 2xs by default."
    :tags="['x-kit::tag', 'x-kit::tag.icon', 'x-kit::tag.content']">

    <x-demo.section title="Colors" description="Every color in every variant. There is no light style for white, black, glass and transparent: they fall back to solid.">
        <x-demo.matrix :columns="$demoVariants">
            @foreach ($demoColors as $color)
                <x-demo.matrix-row :label="$color">
                    @foreach ($demoVariants as $variant)
                        <x-demo.matrix-cell :color="$color">
                            <x-kit::tag :color="$color" :variant="$variant" class="rounded-md">
                                <x-kit::tag.icon>
                                    <iconify-icon icon="lucide:tag"></iconify-icon>
                                </x-kit::tag.icon>
                                <x-kit::tag.content>Tag</x-kit::tag.content>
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
                    <x-kit::tag.icon>
                        <iconify-icon icon="lucide:tag"></iconify-icon>
                    </x-kit::tag.icon>
                    <x-kit::tag.content>Tag</x-kit::tag.content>
                </x-kit::tag>
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Shapes">
        <x-kit::tag color="gray">
            <x-kit::tag.content>rounded-none</x-kit::tag.content>
        </x-kit::tag>
        <x-kit::tag color="gray" class="rounded">
            <x-kit::tag.content>rounded</x-kit::tag.content>
        </x-kit::tag>
        <x-kit::tag color="gray" class="rounded-md">
            <x-kit::tag.content>rounded-md</x-kit::tag.content>
        </x-kit::tag>
        <x-kit::tag color="gray" class="rounded-full">
            <x-kit::tag.content>rounded-full</x-kit::tag.content>
        </x-kit::tag>
        <x-kit::tag color="white" class="rounded-full ring-1 ring-inset">
            <x-kit::tag.content>ring-1</x-kit::tag.content>
        </x-kit::tag>
    </x-demo.section>

    <x-demo.section title="Composition" description="Compose tag.icon and tag.content in any order: the tag handles the spacing.">
        <x-demo.item label="icon + content">
            <x-kit::tag color="emerald" variant="light" class="rounded-full">
                <x-kit::tag.icon>
                    <iconify-icon icon="lucide:circle-check"></iconify-icon>
                </x-kit::tag.icon>
                <x-kit::tag.content>Paid</x-kit::tag.content>
            </x-kit::tag>
        </x-demo.item>

        <x-demo.item label="content + icon">
            <x-kit::tag color="white" class="rounded-full ring-1 ring-inset">
                <x-kit::tag.content>Sort</x-kit::tag.content>
                <x-kit::tag.icon>
                    <iconify-icon icon="lucide:arrow-up-down"></iconify-icon>
                </x-kit::tag.icon>
            </x-kit::tag>
        </x-demo.item>

        <x-demo.item label="status dot">
            <x-kit::tag color="white" class="rounded-full ring-1 ring-inset">
                <x-kit::tag.icon class="flex items-center justify-center">
                    <span class="size-2 rounded-full bg-emerald-500"></span>
                </x-kit::tag.icon>
                <x-kit::tag.content>Online</x-kit::tag.content>
            </x-kit::tag>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Removable" description="A button directly in the tag sits flush against the edge, ideal for a remove action.">
        <div class="flex flex-wrap gap-2" x-data="{ tags: ['design', 'laravel', 'alpine', 'tailwind'] }">
            <template x-for="tag in tags" x-bind:key="tag">
                <x-kit::tag color="white" size="xs" class="rounded-full ring-1 ring-inset">
                    <x-kit::tag.content x-text="tag" />
                    <x-kit::button color="transparent" size="xs" class="rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-900"
                        x-on:click="tags = tags.filter((t) => t !== tag)" x-bind:aria-label="'Remove ' + tag">
                        <x-kit::button.icon>
                            <iconify-icon icon="lucide:x"></iconify-icon>
                        </x-kit::button.icon>
                    </x-kit::button>
                </x-kit::tag>
            </template>
            <x-kit::button x-show="!tags.length" x-cloak size="xs" color="white" class="rounded-full ring-1 ring-inset"
                x-on:click="tags = ['design', 'laravel', 'alpine', 'tailwind']">
                <x-kit::button.content>Reset</x-kit::button.content>
            </x-kit::button>
        </div>
    </x-demo.section>

    <x-demo.section title="Truncate" description="Add truncate to the content to cut a long label with an ellipsis. The tag shrinks to fit its parent.">
        <div class="flex w-48 gap-2 rounded-md border border-dashed border-gray-300 p-2">
            <x-kit::tag color="purple" variant="light" class="rounded-md">
                <x-kit::tag.icon>
                    <iconify-icon icon="lucide:file"></iconify-icon>
                </x-kit::tag.icon>
                <x-kit::tag.content class="truncate">quarterly-report-final-v3.pdf</x-kit::tag.content>
            </x-kit::tag>
        </div>
    </x-demo.section>

    <x-demo.section title="Links and tooltip" description="tag renders any element. Add x-tooltip.raw to get an Alpine tooltip.">
        <x-kit::tag tag="a" href="#links-and-tooltip" color="sky" variant="light" class="rounded-md hover:underline">
            <x-kit::tag.content>#laravel</x-kit::tag.content>
        </x-kit::tag>
        <x-kit::tag color="amber" variant="light" x-tooltip.raw="Waiting for review since 2 days" class="rounded-md">
            <x-kit::tag.icon>
                <iconify-icon icon="lucide:clock"></iconify-icon>
            </x-kit::tag.icon>
            <x-kit::tag.content>Pending</x-kit::tag.content>
        </x-kit::tag>
    </x-demo.section>

    <x-demo.section title="Filter chips" description="Tags with a checkbox inside make toggleable filters.">
        @foreach (['Remote', 'Full-time', 'Part-time', 'Internship'] as $filter)
            <x-kit::tag tag="label" color="white" size="sm"
                class="cursor-pointer rounded-full ring-1 ring-inset has-checked:bg-black has-checked:text-white has-checked:ring-black">
                <input type="checkbox" class="sr-only" name="tag-filters[]" value="{{ $filter }}" @checked($loop->first) />
                <x-kit::tag.content>{{ $filter }}</x-kit::tag.content>
            </x-kit::tag>
        @endforeach
    </x-demo.section>

</x-demo.page>
