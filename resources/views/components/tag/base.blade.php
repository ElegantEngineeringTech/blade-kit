@props([
    'tag' => 'span',
    'color' => null,
    'variant' => 'solid',
    'size' => '2xs',
    'paddingless' => false,
    'tooltip' => null,
])

{{-- blade-formatter-disable --}}
<{{ $tag }} {{ $attributes->class(['el-tag el-spacing el-text el-bg el-ring el-outline el-border el-shadow']) }}
    data-size="{{ $size }}" data-color="{{ $color }}" data-variant="{{ $variant }}"
    @if ($tooltip) x-tooltip.raw="{{ $tooltip }}" @endif>
    {{ $slot }}
</{{ $tag }}>
{{-- blade-formatter-enable --}}
