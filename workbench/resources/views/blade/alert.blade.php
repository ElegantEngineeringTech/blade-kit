@php
    $sizes = ['2xs', 'xs', 'sm', 'base', 'lg', 'xl'];
@endphp

<x-demo.page title="Alert" description="A message banner with an optional icon. sky (light variant) and size lg by default."
    :tags="['x-kit::alert']">

    <x-demo.section title="Colors" description="Every color in every variant: light for inline feedback, solid and elevated for high-emphasis messages. There is no light style for white, black, glass and transparent: they fall back to solid.">
        <x-demo.matrix :columns="$demoVariants">
            @foreach ($demoColors as $color)
                <x-demo.matrix-row :label="$color">
                    @foreach ($demoVariants as $variant)
                        <x-demo.matrix-cell :color="$color">
                            <x-kit::alert :color="$color" :variant="$variant" size="base" @class(['w-full min-w-52 rounded-md', 'ring-1 ring-inset' => $color === 'white' && $variant !== 'elevated'])>
                                <x-slot:icon>
                                    <iconify-icon icon="lucide:info"></iconify-icon>
                                </x-slot:icon>
                                Your trial ends soon.
                            </x-kit::alert>
                        </x-demo.matrix-cell>
                    @endforeach
                </x-demo.matrix-row>
            @endforeach
        </x-demo.matrix>
    </x-demo.section>

    <x-demo.section title="Sizes" description="Scales padding, text and icon.">
        <div class="flex w-full flex-col items-start gap-2">
            @foreach ($sizes as $size)
                <x-kit::alert :size="$size" class="rounded-md">
                    <x-slot:icon>
                        <iconify-icon icon="lucide:info"></iconify-icon>
                    </x-slot:icon>
                    Size {{ $size }}
                </x-kit::alert>
            @endforeach
        </div>
    </x-demo.section>

    <x-demo.section title="Without icon">
        <x-kit::alert color="gray" class="w-full rounded-md">
            Scheduled maintenance on Sunday from 2:00 to 4:00 UTC.
        </x-kit::alert>
    </x-demo.section>

    <x-demo.section title="Title, description and actions" description="The content is a slot: compose freely. Links are underlined automatically.">
        <x-kit::alert color="amber" class="w-full rounded-lg">
            <x-slot:icon>
                <iconify-icon icon="lucide:triangle-alert"></iconify-icon>
            </x-slot:icon>
            <div class="flex grow flex-col gap-1">
                <p class="font-semibold">Your subscription is about to expire</p>
                <p class="text-sm">Renew before June 30 to keep access to your projects. <a href="#title-description-and-actions">Learn more</a></p>
                <div class="mt-2 flex gap-2">
                    <x-kit::button size="sm" color="amber" class="rounded-md">Renew now</x-kit::button>
                    <x-kit::button size="sm" color="transparent" class="rounded-md hover:bg-amber-400/20">Remind me later</x-kit::button>
                </div>
            </div>
        </x-kit::alert>
    </x-demo.section>

    <x-demo.section title="Dismissible" description="Add a close button with a bit of Alpine.">
        <div class="w-full" x-data="{ open: true }">
            <x-kit::alert color="sky" class="items-center rounded-md" x-show="open" x-transition.opacity>
                <x-slot:icon>
                    <iconify-icon icon="lucide:info"></iconify-icon>
                </x-slot:icon>
                <span class="grow">You can dismiss this message.</span>
                <x-kit::button size="xs" color="transparent" class="-my-1 rounded-md hover:bg-sky-400/20"
                    x-on:click="open = false" aria-label="Dismiss">
                    <x-slot:icon>
                        <iconify-icon icon="lucide:x"></iconify-icon>
                    </x-slot:icon>
                </x-kit::button>
            </x-kit::alert>
            <x-kit::button x-show="!open" x-cloak size="sm" color="white" class="rounded-md ring-1 ring-inset"
                x-on:click="open = true">
                Show again
            </x-kit::button>
        </div>
    </x-demo.section>

    <x-demo.section title="Styles" description="Shape and accents are utility classes.">
        <div class="grid w-full gap-3 sm:grid-cols-2">
            <x-kit::alert color="emerald" class="rounded-none">rounded-none</x-kit::alert>
            <x-kit::alert color="emerald" class="rounded-full px-5">rounded-full</x-kit::alert>
            <x-kit::alert color="white" variant="solid" class="rounded-md ring-1 ring-inset">ring-1</x-kit::alert>
            <x-kit::alert color="emerald" class="border-l-4">border-l-4</x-kit::alert>
            <x-kit::alert color="white" variant="solid" class="rounded-md shadow-md ring-1 ring-inset">white + shadow-md</x-kit::alert>
            <x-kit::alert color="rose" class="rounded-md shadow-lg">colored shadow-lg</x-kit::alert>
        </div>
    </x-demo.section>

</x-demo.page>
