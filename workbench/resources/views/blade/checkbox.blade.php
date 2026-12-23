@php
    $colors = ['text-black', 'text-gray-500', 'text-sky-500', 'text-emerald-500', 'text-rose-500', 'text-purple-500', 'text-yellow-500', 'text-amber-500'];
    $sizes = ['text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl'];
@endphp

<x-demo.page title="Checkbox"
    description="A native checkbox sized in em, so it follows the surrounding font size and aligns with the first line of text. The checked color is the current text color."
    :tags="['x-kit::checkbox']">

    <x-demo.section title="States">
        <x-demo.item label="unchecked">
            <x-kit::checkbox aria-label="Unchecked" />
        </x-demo.item>
        <x-demo.item label="checked">
            <x-kit::checkbox checked aria-label="Checked" />
        </x-demo.item>
        <x-demo.item label="disabled">
            <x-kit::checkbox disabled class="disabled:opacity-50" aria-label="Disabled" />
        </x-demo.item>
        <x-demo.item label="disabled + checked">
            <x-kit::checkbox disabled checked class="disabled:opacity-50" aria-label="Disabled and checked" />
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="Colors" description="Set a text color class on the checkbox.">
        @foreach ($colors as $color)
            <x-demo.item :label="$color">
                <x-kit::checkbox checked :class="$color" aria-label="{{ $color }}" />
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Sizes" description="Size follows font-size, set on the checkbox or a parent label.">
        @foreach ($sizes as $size)
            <x-demo.item :label="$size">
                <label class="{{ $size }} flex gap-2">
                    <x-kit::checkbox checked />
                    Label
                </label>
            </x-demo.item>
        @endforeach
    </x-demo.section>

    <x-demo.section title="Shapes">
        <x-demo.item label="rounded-none">
            <x-kit::checkbox checked class="rounded-none" aria-label="Square" />
        </x-demo.item>
        <x-demo.item label="rounded (default)">
            <x-kit::checkbox checked aria-label="Rounded" />
        </x-demo.item>
        <x-demo.item label="rounded-full">
            <x-kit::checkbox checked class="rounded-full" aria-label="Round" />
        </x-demo.item>
    </x-demo.section>

    <x-demo.section title="With description" description="The box stays aligned with the first line of a multi-line label.">
        <fieldset class="flex max-w-md flex-col gap-4">
            <legend class="sr-only">Notifications</legend>
            @foreach (['Comments' => 'Get notified when someone comments on one of your posts or replies to your comment.', 'Mentions' => 'Get notified when someone mentions you.', 'Product updates' => 'A monthly email about new features and improvements.'] as $title => $help)
                <label class="flex gap-3">
                    <x-kit::checkbox name="notifications[]" :value="$title" :checked="!$loop->last" />
                    <span>
                        <span class="block font-semibold">{{ $title }}</span>
                        <span class="block text-sm text-gray-500">{{ $help }}</span>
                    </span>
                </label>
            @endforeach
        </fieldset>
    </x-demo.section>

    <x-demo.section title="Select all" description="Bind checked with Alpine to drive a whole list from one box.">
        <div class="flex flex-col gap-2" x-data="{
            items: ['Apples', 'Bananas', 'Cherries'],
            selected: ['Apples'],
            get all() { return this.selected.length === this.items.length },
            toggleAll() { this.selected = this.all ? [] : [...this.items] },
        }">
            <label class="flex gap-2 font-semibold">
                <x-kit::checkbox x-bind:checked="all" x-on:change="toggleAll" />
                Select all
            </label>
            <template x-for="item in items" x-bind:key="item">
                <label class="ml-6 flex gap-2">
                    <x-kit::checkbox x-bind:value="item" x-model="selected" />
                    <span x-text="item"></span>
                </label>
            </template>
        </div>
    </x-demo.section>

    <x-demo.section title="Inline field" description="Pair with x-kit::field.inline for a label, help text and error in one row.">
        <x-kit::field.inline
            class="w-full max-w-md">
            <x-kit::field.content>
                <x-kit::field.label for="checkbox-terms">Accept the terms</x-kit::field.label>
                <x-kit::field.help>You can withdraw your consent at any time.</x-kit::field.help>
            </x-kit::field.content>
            <x-kit::checkbox id="checkbox-terms" class="text-lg" />
        </x-kit::field.inline>
    </x-demo.section>

</x-demo.page>
