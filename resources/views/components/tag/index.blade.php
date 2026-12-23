@blaze(fold: true, safe: ['color'])

@props([
    'tag' => 'span',
    'size' => '2xs',
    'color' => null,
    'variant' => 'solid',
])

{{-- blade-formatter-disable --}}
<{{ $tag }} {{ $attributes->class(['el-tag el-color el-size el-text el-bg el-ring el-border el-shadow']) }}
    data-size="{{ $size }}" data-color="{{ $color }}" data-variant="{{ $variant }}">
    {{ $slot }}
</{{ $tag }}>
{{-- blade-formatter-enable --}}
