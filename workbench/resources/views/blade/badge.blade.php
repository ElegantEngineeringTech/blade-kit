<x-demo.page title="Badge"
    description="A counter or dot for notifications. Counts of 0 or 1 render a dot, larger counts are capped at max. rose by default."
    :tags="['x-kit::badge']">

    <x-demo.section title="Dot" description="count 0 or 1 renders a dot.">
        <x-demo.item label="count 0">
            <x-kit::badge />
        </x-demo.item>
        <x-demo.item label="count 1">
            <x-kit::badge :count="1" />
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Counts">
        @foreach ([2, 9, 42, 99, 100, 1500] as $count)
            <x-demo.item :label="'count ' . $count">
                <x-kit::badge :count="$count" />
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Max" description="Above max, the badge shows max+.">
        <x-demo.item label="count 12, max 9">
            <x-kit::badge :count="12" :max="9" />
        </x-demo.item>
        <x-demo.item label="count 120, max 99">
            <x-kit::badge :count="120" />
        </x-demo.item>
        <x-demo.item label="count 1200, max 999">
            <x-kit::badge :count="1200" :max="999" />
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Negative counts">
        <x-demo.item label="count -3">
            <x-kit::badge :count="-3" />
        </x-demo.item>
        <x-demo.item label="count -150">
            <x-kit::badge :count="-150" />
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Colors" description="Every color in every variant, as a dot and as a count. There is no light style for white, black, glass and transparent: they fall back to solid.">
        <x-demo.matrix :columns="$demoVariants">
            @foreach ($demoColors as $color)
                <x-demo.matrix-row :label="$color">
                    @foreach ($demoVariants as $variant)
                        <x-demo.matrix-cell :color="$color">
                            <x-kit::badge :color="$color" :variant="$variant" />
                            <x-kit::badge :count="5" :color="$color" :variant="$variant" />
                            <x-kit::badge :count="100" :color="$color" :variant="$variant" />
                        </x-demo.matrix-cell>
                    @endforeach
                </x-demo.matrix-row>
            @endforeach
        </x-demo.matrix>
    </x-demo.section>

    <x-demo.section title="Accessible label" description="label adds screen-reader text and hides the visual number from assistive tech.">
        <x-demo.item label='label="3 unread messages"'>
            <x-kit::badge :count="3" label="3 unread messages" />
        </x-demo.item>
        <x-demo.item label='dot + label="New"'>
            <x-kit::badge label="New" />
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="On buttons" description="Inside a button, use x-kit::button.badge: it positions itself. See the Button page for more.">
        <x-demo.item label="icon, dot">
            <x-kit::button color="white" class="rounded-full ring-1 ring-inset" aria-label="Notifications">
                <x-kit::button.icon>
                    <iconify-icon icon="lucide:bell"></iconify-icon>
                    <x-kit::button.badge :count="1" />
                </x-kit::button.icon>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="icon, count">
            <x-kit::button color="white" size="xl" class="rounded-full ring-1 ring-inset" aria-label="Messages">
                <x-kit::button.icon>
                    <iconify-icon icon="lucide:messages-square"></iconify-icon>
                    <x-kit::button.badge :count="8" />
                </x-kit::button.icon>
            </x-kit::button>
        </x-demo.item>

        <x-demo.item label="label, count">
            <x-kit::button color="white" class="rounded-md ring-1 ring-inset">
                <x-kit::button.content>Inbox</x-kit::button.content>
                <x-kit::button.badge :count="24" />
            </x-kit::button>
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Positioned" description="Anywhere else, position it yourself.">
        <div class="relative">
            <span class="flex size-12 items-center justify-center rounded-full bg-sky-500 font-bold text-white">JD</span>
            <x-kit::badge color="emerald" class="absolute bottom-0 right-0" label="Online" />
        </div>

        <div class="relative">
            <span class="flex size-12 items-center justify-center rounded-lg bg-gray-200">
                <iconify-icon icon="lucide:shopping-cart" class="text-2xl"></iconify-icon>
            </span>
            <x-kit::badge :count="3" color="black" class="absolute -right-2 -top-2" label="3 items in cart" />
        </div>
    </x-demo.section>

</x-demo.page>
