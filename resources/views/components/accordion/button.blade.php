@props(['color' => 'transparent'])

<x-kit::button :color="$color" :attributes="$attributes->class(['el-accordion-button'])" x-on:click="expanded = !expanded"
    x-bind:aria-expanded="expanded" x-bind:aria-controls="$id('accordion')">
    {{ $slot }}
</x-kit::button>
