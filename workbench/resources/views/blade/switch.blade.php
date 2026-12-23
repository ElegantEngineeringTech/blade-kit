@php
    $colors = array_diff($demoColors, ['glass', 'transparent']);
    $sizes = ['text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl'];
@endphp

<x-demo.page title="Switch"
    description='A checkbox with role="switch". Height is 1.2em, so it scales with font size and lines up with text.'
    :tags="['x-kit::switch']">

    <x-demo.section title="States">
        <x-demo.item label="off">
            <x-kit::switch aria-label="Off" />
        </x-demo.item>
        <x-demo.item label="on">
            <x-kit::switch checked aria-label="On" />
        </x-demo.item>
        <x-demo.item label="disabled">
            <x-kit::switch disabled aria-label="Disabled" />
        </x-demo.item>
        <x-demo.item label="disabled + on">
            <x-kit::switch disabled checked aria-label="Disabled and on" />
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Colors" description="emerald by default. The color only shows when the switch is on.">
        <x-demo.matrix :columns="['off', 'on']">
            @foreach ($colors as $color)
                <x-demo.matrix-row :label="$color">
                    @foreach ([false, true] as $checked)
                        <x-demo.matrix-cell :color="$color">
                            <x-kit::switch :color="$color" :checked="$checked" aria-label="{{ $color }}" />
                        </x-demo.matrix-cell>
                    @endforeach
                </x-demo.matrix-row>
            @endforeach
        </x-demo.matrix>
    </x-demo.section>

    <x-demo.section title="Sizes" description="Change the font size on the switch or its parent.">
        @foreach ($sizes as $size)
            <x-demo.item :label="$size">
                <x-kit::switch checked :class="$size" aria-label="{{ $size }}" />
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Shapes" description="The thumb radius follows the track radius.">
        @foreach (['rounded' => 'rounded', 'rounded-md' => 'rounded-md', 'rounded-lg' => 'rounded-lg', '' => 'default', 'rounded-full' => 'rounded-full'] as $class => $label)
            <x-demo.item :label="$label">
                <x-kit::switch checked :class="'text-lg ' . $class" aria-label="{{ $label }}" />
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="With label">
        <label class="flex items-center gap-3">
            <x-kit::switch checked />
            Label after
        </label>

        <label class="flex items-center gap-3">
            Label before
            <x-kit::switch color="sky" />
        </label>
    </x-demo.section>

    <x-demo.section title="Settings list" description="x-kit::field.inline puts the label and help on the left and the switch on the right.">
        <div class="flex w-full max-w-lg flex-col divide-y divide-gray-200">
            @foreach ([
                ['Two-factor authentication', 'Require a code from your phone when signing in.', true],
                ['Login alerts', 'Email me when there is a sign-in from a new device.', true],
                ['Marketing emails', 'News, offers and product announcements.', false],
            ] as [$label, $help, $checked])
                <x-kit::field.inline
                    class="py-3 first:pt-0 last:pb-0">
                    <x-kit::field.content>
                        <x-kit::field.label :for="'switch-setting-' . $loop->index">{{ $label }}</x-kit::field.label>
                        <x-kit::field.help>{{ $help }}</x-kit::field.help>
                    </x-kit::field.content>
                    <x-kit::switch :id="'switch-setting-' . $loop->index" :checked="$checked" />
                </x-kit::field.inline>
            @endforeach
        </div>
    </x-demo.section>

    <x-demo.section title="Exclusive switches" description='type="radio" drops role="switch" and makes switches with the same name mutually exclusive.'>
        <div class="flex flex-col gap-2">
            @foreach (['Monthly billing', 'Yearly billing (−20%)'] as $label)
                <label class="flex items-center gap-3">
                    <x-kit::switch type="radio" name="switch-billing" color="purple" :checked="$loop->first" />
                    {{ $label }}
                </label>
            @endforeach
        </div>
    </x-demo.section>

</x-demo.page>
