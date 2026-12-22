{{--
    Not compiled with Blaze on purpose, only its internal parts are (button.base and button.icon).
    Compiled, it would hide wire:key from the Livewire components nested in its slots,
    hide its props from the children reading them with "aware", and render loose text
    outside of the button when the default slot is explicit.
--}}
@props([
    'tag' => null,
    'size' => 'base',
    'colorChecked' => null,
    'variantChecked' => 'solid',
    'icon' => null,
    'iconRight' => null,
    'content' => null,
    'offset' => true,
    'loader' => null,
    'badge' => null,
    'before' => null,
    'input' => null,
    'after' => null,
])

@php
    $target = $attributes->get('wire:target');
    $_tag = $tag ?? ($input ? 'label' : null);
    $_colorChecked = $colorChecked ?? ($input ? 'black' : null);
@endphp

{{-- The `.busy` modifier only makes the attribute name unique, Livewire ignores it --}}
<x-kit::button.base :attributes="$attributes->when(
    $target,
    fn($a) => $a->merge([
        'wire:loading.attr' => 'disabled',
        'wire:loading.attr.busy' => 'aria-busy',
        'wire:loading.class' => 'el-loading',
    ]),
)" :size="$size" :color-checked="$_colorChecked" :variant-checked="$variantChecked" :tag="$_tag">
    {{ $before }}
    {{ $input }}

    @if ($icon)
        @php
            $iconAttributes = is_object($icon) ? $icon->attributes : new \Illuminate\View\ComponentAttributeBag();
        @endphp

        <x-kit::button.icon :icon="$icon" :offset="$offset" :badge="$badge" :attributes="$iconAttributes" />
    @endif

    @if ($slot->hasActualContent() || $content)
        @php
            $contentAttributes = is_object($content)
                ? $content->attributes
                : new \Illuminate\View\ComponentAttributeBag();
        @endphp
        <span
            {{ $contentAttributes->class([
                'el-button-content',
                'ml-2' => $icon && $offset,
                'mr-2' => $iconRight && $offset,
            ]) }}>

            {{ $content ?? $slot }}

            @if (!$icon && $badge)
                <x-kit::badge class="absolute -right-3 -top-1" :count="$badge" />
            @endif
        </span>
    @endif

    @if ($iconRight)
        @php
            $iconAttributes = is_object($iconRight)
                ? $iconRight->attributes
                : new \Illuminate\View\ComponentAttributeBag();
        @endphp

        <x-kit::button.icon :icon="$iconRight" :offset="$offset" :attributes="$iconAttributes" />
    @endif

    <span class="el-loader">
        <span class="el-loader-spin" aria-hidden="true"></span>
        {{ $loader }}
    </span>

    {{ $after }}
</x-kit::button.base>
