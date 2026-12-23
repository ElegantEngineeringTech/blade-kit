@php
    $sizes = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'];
@endphp

<x-demo.page title="Alert" description="A message banner, composed from alert.icon and alert.content. sky (light variant) and size lg by default."
    :tags="['x-kit::alert', 'x-kit::alert.icon', 'x-kit::alert.content']">

    <x-demo.section title="Colors" description="Every color in every variant: light for inline feedback, solid and elevated for high-emphasis messages. There is no light style for white, black, glass and transparent: they fall back to solid.">
        <x-demo.matrix :columns="$demoVariants">
            @foreach ($demoColors as $color)
                <x-demo.matrix-row :label="$color">
                    @foreach ($demoVariants as $variant)
                        <x-demo.matrix-cell :color="$color">
                            <x-kit::alert :color="$color" :variant="$variant" size="md" class="w-full min-w-52 rounded-md">
                                <x-kit::alert.icon>
                                    <iconify-icon icon="lucide:info"></iconify-icon>
                                </x-kit::alert.icon>
                                <x-kit::alert.content>Your trial ends soon.</x-kit::alert.content>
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
                    <x-kit::alert.icon>
                        <iconify-icon icon="lucide:info"></iconify-icon>
                    </x-kit::alert.icon>
                    <x-kit::alert.content>Size {{ $size }}</x-kit::alert.content>
                </x-kit::alert>
            @endforeach
        </div>
    </x-demo.section>

    <x-demo.section title="Without icon">
        <x-kit::alert color="gray" class="w-full rounded-md">
            <x-kit::alert.content>Scheduled maintenance on Sunday from 2:00 to 4:00 UTC.</x-kit::alert.content>
        </x-kit::alert>
    </x-demo.section>

    <x-demo.section title="Title, description and actions" description="Put anything in alert.content. Links are underlined automatically.">
        <x-kit::alert color="amber" class="w-full rounded-lg">
            <x-kit::alert.icon>
                <iconify-icon icon="lucide:triangle-alert"></iconify-icon>
            </x-kit::alert.icon>
            <x-kit::alert.content class="flex flex-col gap-1">
                <p class="font-semibold">Your subscription is about to expire</p>
                <p class="text-sm">Renew before June 30 to keep access to your projects. <a href="#title-description-and-actions">Learn more</a></p>
                <div class="mt-2 flex gap-2">
                    <x-kit::button size="sm" color="amber" class="rounded-md">
                        <x-kit::button.content>Renew now</x-kit::button.content>
                    </x-kit::button>
                    <x-kit::button size="sm" color="transparent" class="rounded-md hover:bg-amber-400/20">
                        <x-kit::button.content>Remind me later</x-kit::button.content>
                    </x-kit::button>
                </div>
            </x-kit::alert.content>
        </x-kit::alert>
    </x-demo.section>

    <x-demo.section title="Dismissible" description="Add a button directly in the alert, with a bit of Alpine. It has the same space on every side.">
        <div class="w-full" x-data="{ open: true }">
            <x-kit::alert color="sky" class="rounded-md" x-show="open" x-transition.opacity>
                <x-kit::alert.icon>
                    <iconify-icon icon="lucide:info"></iconify-icon>
                </x-kit::alert.icon>
                <x-kit::alert.content>You can dismiss this message.</x-kit::alert.content>
                <x-kit::button size="xs" color="transparent" class="rounded-md hover:bg-sky-400/20"
                    x-on:click="open = false" aria-label="Dismiss">
                    <x-kit::button.icon>
                        <iconify-icon icon="lucide:x"></iconify-icon>
                    </x-kit::button.icon>
                </x-kit::button>
            </x-kit::alert>
            <x-kit::button x-show="!open" x-cloak size="sm" color="white" class="rounded-md ring-1 ring-inset"
                x-on:click="open = true">
                <x-kit::button.content>Show again</x-kit::button.content>
            </x-kit::button>
        </div>
    </x-demo.section>

    <x-demo.section title="Styles" description="Shape and accents are utility classes.">
        <div class="grid w-full gap-3 sm:grid-cols-2">
            <x-kit::alert color="emerald" class="rounded-none"><x-kit::alert.content>rounded-none</x-kit::alert.content></x-kit::alert>
            <x-kit::alert color="emerald" class="rounded-full px-4"><x-kit::alert.content>rounded-full</x-kit::alert.content></x-kit::alert>
            <x-kit::alert color="white" variant="solid" class="rounded-md ring-1 ring-inset"><x-kit::alert.content>ring-1</x-kit::alert.content></x-kit::alert>
            <x-kit::alert color="emerald" class="border-l-4"><x-kit::alert.content>border-l-4</x-kit::alert.content></x-kit::alert>
            <x-kit::alert color="white" variant="solid" class="rounded-md shadow-md ring-1 ring-inset"><x-kit::alert.content>white + shadow-md</x-kit::alert.content></x-kit::alert>
            <x-kit::alert color="rose" class="rounded-md shadow-lg"><x-kit::alert.content>colored shadow-lg</x-kit::alert.content></x-kit::alert>
        </div>
    </x-demo.section>

</x-demo.page>
