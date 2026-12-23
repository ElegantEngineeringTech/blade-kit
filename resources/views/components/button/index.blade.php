{{--
    Not compiled with Blaze on purpose, only its parts are (button.icon, button.content...).
    Compiled, it would hide wire:key from the Livewire components nested in its slot,
    and hide its props from the children reading them with "aware".
--}}
@props([
    'tag' => 'button',
    'type' => null,
    'size' => 'md',
    'color' => 'white',
    'variant' => 'solid',
    'colorChecked' => null,
    'variantChecked' => 'solid',
    'disabled' => false,
    'download' => false,
])

@php
    $type ??= $tag === 'button' ? 'button' : null;
    $colorChecked ??= $tag === 'label' ? 'black' : null;

    if ($attributes->get('wire:target')) {
        $attributes = $attributes->merge([
            'wire:loading.attr' => 'disabled',
            // The `.busy` modifier only makes the attribute name unique, Livewire ignores it
            'wire:loading.attr.busy' => 'aria-busy',
            'wire:loading.class' => 'el-loading',
        ]);
    }
@endphp

{{-- blade-formatter-disable --}}
<{{ $tag }} {{ $attributes->class(['el-button el-color el-size el-text el-bg el-ring el-border el-shadow']) }}
    data-size="{{ $size }}" data-color="{{ $color }}" data-variant="{{ $variant }}" @if($colorChecked) data-color-checked="{{ $colorChecked }}" data-variant-checked="{{ $variantChecked }}" @endif
    @disabled($disabled) @if ($type) type="{{ $type }}" @endif
    @if (is_string($download)) download="{{ $download }}" @elseif($download) download @endif>
    {{ $slot }}
</{{ $tag }}>
{{-- blade-formatter-enable --}}
