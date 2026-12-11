@props([
    'expanded' => false,
    'button' => null,
])

<div {{ $attributes->class(['el-accordion']) }} x-data="{
    expanded: {{ Js::from($expanded) }},
}" x-id="['accordion']">

    @if (is_string($button))
        <x-kit::accordion.button class="w-full font-semibold">
            {{ $button }}
        </x-kit::accordion.button>
    @else
        {{ $button }}
    @endif

    <div x-show="expanded" x-collapse x-cloak class="el-accordion-content" data-collapse="alpine"
        x-bind:id="$id('accordion')">
        {{ $slot }}
    </div>
</div>
