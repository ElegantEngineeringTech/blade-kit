@props([
    'tag' => 'div',
    'color' => null,
])

{{-- blade-formatter-disable --}}
<{{ $tag }} {{ $attributes->class(['el-choice-item', 'el-color' => $color])->merge(['data-color' => $color]) }}>
    {{ $slot }}
</{{ $tag }}>
{{-- blade-formatter-enable --}}
