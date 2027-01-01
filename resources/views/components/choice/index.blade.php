@props([
    'tag' => 'div',
    'size' => 'md',
    'color' => 'black',
])

{{-- blade-formatter-disable --}}
<{{ $tag }} {{ $attributes->class(['el-choice el-color el-size']) }} data-size="{{ $size }}" data-color="{{ $color }}">
    {{ $slot }}
</{{ $tag }}>
{{-- blade-formatter-enable --}}
